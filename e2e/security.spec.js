import { expect, test } from "@playwright/test";
import { MongoClient } from "mongodb";
import { demo, signUp } from "./helpers";

test("a user cannot promote, upgrade or unblock themselves", async ({ page }) => {
  await signUp(page, "client", "Mallory");
  const update = (data) => page.evaluate(async (body) => (await fetch("/api/auth/update-user", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })).status, data);
  for (const body of [{ role: "admin" }, { plan: "freelancer_elite" }, { isBlocked: true }, { isDemo: true }]) expect(await update(body), JSON.stringify(body)).toBe(400);
  expect(await update({ name: "Mallory M" })).toBe(200);
  await page.goto("/dashboard/admin");
  await expect(page).toHaveURL(/dashboard\/client/);
});

test("signing up as an admin creates a client", async ({ request }) => {
  const email = `sneaky-${Date.now()}@example.com`;
  const response = await request.post("/api/auth/sign-up/email", { data: { name: "Sneaky", email, password: "Test-password-1", role: "admin" }, headers: { origin: "http://localhost:3100" } });
  expect((await response.json()).user.role).toBe("client");
});

test("login ignores redirects to other sites", async ({ page }) => {
  const email = await signUp(page, "client", "Riley");
  await page.context().clearCookies();
  await page.goto("/auth/login?redirect=//example.com");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill("Test-password-1");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page).toHaveURL("http://localhost:3100/dashboard/client");
});

test("the demo admin is read-only and sees masked emails", async ({ page }) => {
  await demo(page, "admin");
  await page.goto("/dashboard/admin/users");
  await expect(page.getByRole("cell", { name: "d***@example.com" }).first()).toBeVisible();
  await page.getByRole("button", { name: "Block" }).first().click();
  await expect(page.getByText("The demo admin is read-only")).toBeVisible();
});

test("a blocked user cannot sign back in", async ({ page }) => {
  const email = await signUp(page, "client", "Blake");
  const mongo = await new MongoClient("mongodb://127.0.0.1:27199/?replicaSet=testset").connect();
  await mongo.db("skill-swap-e2e").collection("users").updateOne({ email }, { $set: { isBlocked: true } });
  await mongo.close();
  await page.context().clearCookies();
  await page.goto("/auth/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill("Test-password-1");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByText(/blocked/i)).toBeVisible();
  await expect(page).toHaveURL(/auth\/login/);
});

test("demo profiles cannot be changed", async ({ page }) => {
  await demo(page, "client");
  const status = await page.evaluate(async () => (await fetch("/api/auth/update-user", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: "Defaced" }) })).status);
  expect(status).toBeGreaterThanOrEqual(400);
});
