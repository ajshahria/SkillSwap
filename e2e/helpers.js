import { createHmac } from "node:crypto";
import { expect } from "@playwright/test";

export const apiUrl = "http://localhost:5100";

export async function demo(page, role) {
  await page.goto("/auth/login");
  await page.getByRole("button", { name: new RegExp(`^${role}`, "i") }).click();
  await expect(page).toHaveURL(new RegExp(`/dashboard/${role}`, "i"));
}

export async function signUp(page, role, name) {
  const email = `${role}-${Date.now()}@example.com`;
  // Sign-up is limited to three tries per address every ten seconds, so each test user gets its own.
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.0.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}` });
  await page.goto("/auth/signup");
  await page.getByLabel(role === "client" ? "I need work done" : "I want to work").check();
  await page.getByLabel("Name").fill(name);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill("Test-password-1");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(role === "client" ? /dashboard\/client/ : /profile/);
  return email;
}

// Plays Stripe's part: a signed checkout.session.completed event, as the real webhook sends.
export async function payWithWebhook(request, { taskId, proposalId, amount }) {
  const payload = JSON.stringify({
    id: "evt_e2e", object: "event", type: "checkout.session.completed",
    data: { object: { id: `cs_${proposalId}`, payment_status: "paid", payment_intent: `pi_${proposalId}`, amount_total: amount * 100, metadata: { kind: "task", taskId, proposalId } } },
  });
  const time = Math.floor(Date.now() / 1000);
  const signature = createHmac("sha256", "whsec_local").update(`${time}.${payload}`).digest("hex");
  const response = await request.post(`${apiUrl}/api/webhooks/stripe`, { data: Buffer.from(payload), headers: { "content-type": "application/json", "stripe-signature": `t=${time},v1=${signature}` } });
  expect(response.status()).toBe(200);
}
