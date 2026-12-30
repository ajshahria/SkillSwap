import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { demo } from "./helpers";

const check = async (page) => {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target).join(", ")}`)).toEqual([]);
};
const noSidewaysScroll = async (page) => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

for (const path of ["/", "/tasks", "/freelancers", "/how-it-works", "/pricing", "/auth/login", "/auth/signup"]) {
  test(`${path} is accessible and fits a phone`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await check(page);
    await page.setViewportSize({ width: 360, height: 740 });
    await noSidewaysScroll(page);
  });
}

test("client demo: dashboard and project pages are accessible and fit a phone", async ({ page }) => {
  await demo(page, "client");
  await expect(page.getByRole("heading", { name: "Waiting for you" })).toBeVisible();
  await check(page);
  await page.getByRole("link", { name: "Review work" }).first().click();
  await expect(page.getByRole("heading", { name: "The work is ready for you" })).toBeVisible();
  await check(page);
  await page.setViewportSize({ width: 360, height: 740 });
  for (const path of [page.url(), "/dashboard/client", "/dashboard/client/my-tasks", "/dashboard/client/proposals", "/dashboard/client/post-task"]) {
    await page.goto(path);
    await noSidewaysScroll(page);
  }
});

test("freelancer demo shows explained matches", async ({ page }) => {
  await demo(page, "freelancer");
  await expect(page.getByText("100% match").first()).toBeVisible();
  await expect(page.getByText("Matches your skills: React, Accessibility")).toBeVisible();
  await check(page);
});

test("unknown tasks and profiles show the not-found page", async ({ page }) => {
  for (const path of ["/tasks/bad-id", "/freelancers/bad-id", "/tasks/64b000000000000000000000"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { name: "We can't find that page" })).toBeVisible();
  }
});
