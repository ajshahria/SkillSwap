import "server-only";
import { createHmac } from "node:crypto";
import { auth } from "./auth";

export const demoEnabled = () => process.env.DEMO_LOGIN_ENABLED === "true";

const emails = {
  client: "demo-client@example.com",
  freelancer: "demo-freelancer@example.com",
  admin: "demo-admin@example.com",
};

// Signs a visitor in to a seeded account. The password is derived from the server secret, so
// there is no shared password to leak. The isDemo check means this can only open demo accounts.
export async function signInAsDemo(role) {
  const email = emails[role];
  if (!email) return null;
  const { internalAdapter, password: hasher } = await auth.$context;
  const found = await internalAdapter.findUserByEmail(email, { includeAccounts: true });
  if (!found?.user.isDemo) return null;
  const password = createHmac("sha256", process.env.BETTER_AUTH_SECRET).update(`demo:${role}`).digest("base64url");
  if (!found.accounts.some((account) => account.providerId === "credential")) {
    await internalAdapter.linkAccount({
      userId: found.user.id, accountId: found.user.id, providerId: "credential", password: await hasher.hash(password),
    });
  }
  return auth.api.signInEmail({ body: { email, password }, asResponse: true });
}
