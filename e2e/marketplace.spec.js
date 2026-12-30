import { expect, test } from "@playwright/test";
import { payWithWebhook, signUp } from "./helpers";

test("a project runs from posted task to released payment and review", async ({ browser, request }) => {
  const client = await (await browser.newContext()).newPage();
  const freelancer = await (await browser.newContext()).newPage();
  await signUp(client, "client", "Casey Client");
  await signUp(freelancer, "freelancer", "Frankie Freelancer");

  await client.goto("/dashboard/client/post-task");
  await client.getByLabel("Title").fill("Repair our newsletter form");
  await client.getByLabel("What do you need?").fill("The form loses what people typed when the email is invalid. Please fix it.");
  await client.getByLabel("Category").selectOption("Development");
  await client.getByLabel("Budget (USD)").fill("90");
  await client.getByLabel("Deadline").fill(new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10));
  await client.getByRole("button", { name: "Post task" }).click();
  await expect(client).toHaveURL(/my-tasks/);

  await freelancer.goto("/tasks");
  await freelancer.getByLabel("Search").fill("newsletter form");
  await freelancer.getByRole("link", { name: /Repair our newsletter form/ }).click();
  await freelancer.getByRole("link", { name: "Send a proposal" }).click();
  await expect(freelancer).toHaveURL(/\/proposal$/);
  const taskId = freelancer.url().match(/tasks\/(\w+)\//)[1];
  await freelancer.getByLabel("Your price (USD)").fill("80");
  await freelancer.getByLabel("Days you need").fill("2");
  await freelancer.getByLabel("Message to the client").fill("I have fixed this exact problem before and can start today.");
  await freelancer.getByRole("button", { name: "Send proposal" }).click();
  await expect(freelancer).toHaveURL(/freelancer\/proposals/);

  await client.goto("/dashboard/client/proposals");
  const proposalId = await client.getByRole("button", { name: "Hire for $80" }).getAttribute("value");
  await payWithWebhook(request, { taskId, proposalId, amount: 80 });

  await freelancer.goto(`/projects/${taskId}`);
  await expect(freelancer.getByText("Held until approval")).toBeVisible();
  await freelancer.getByLabel("Message").fill("Started on it.");
  await freelancer.getByRole("button", { name: "Send", exact: true }).click();
  await expect(freelancer.getByText("Started on it.")).toBeVisible();
  await freelancer.getByLabel("Link to the finished work").fill("https://example.com/first-version");
  await freelancer.getByRole("button", { name: "Deliver work" }).click();
  await expect(freelancer.getByRole("heading", { name: "Waiting for the client" })).toBeVisible();

  await client.goto(`/projects/${taskId}`);
  await client.getByRole("button", { name: "Request changes" }).click();
  await client.getByLabel("What should change?").fill("Please also keep the name field filled in.");
  await client.getByRole("button", { name: "Send request" }).click();
  await expect(client.getByRole("heading", { name: "Work is under way" })).toBeVisible();

  await freelancer.reload();
  await freelancer.getByLabel("Link to the finished work").fill("https://example.com/second-version");
  await freelancer.getByRole("button", { name: "Deliver again" }).click();
  await expect(freelancer.getByRole("heading", { name: "Waiting for the client" })).toBeVisible();

  await client.reload();
  await client.getByRole("button", { name: "Approve and release $80" }).click();
  await expect(client.getByText("Released to the freelancer")).toBeVisible();
  await client.getByText("5 out of 5").click({ force: true });
  await client.getByLabel("Review", { exact: true }).fill("Quick and careful work.");
  await client.getByRole("button", { name: "Post review" }).click();
  await expect(client.getByText("left a review")).toBeVisible();

  await freelancer.goto("/dashboard/freelancer/earnings");
  await expect(freelancer.getByRole("row", { name: /Repair our newsletter form.*\$80.*Released/ })).toBeVisible();
  await freelancer.getByRole("button", { name: /Notifications, \d unread/ }).click();
  await expect(freelancer.getByText("approved your work on")).toBeVisible();
});
