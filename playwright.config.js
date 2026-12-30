import { defineConfig, devices } from "@playwright/test";

// Both apps run against an in-memory database. Every variable is set here on purpose:
// real environment variables win over .env.local, so a test run can never reach real data.
const web = 3100;
const api = 5100;
const mongo = 27199;
const env = {
  MONGO_URI: `mongodb://127.0.0.1:${mongo}/?replicaSet=testset`,
  AUTH_DB_NAME: "skill-swap-e2e",
  BETTER_AUTH_SECRET: "only-for-local-end-to-end-tests-0000",
  BETTER_AUTH_URL: `http://localhost:${web}`,
  NEXT_PUBLIC_BASE_URL: `http://localhost:${api}`,
  DEMO_LOGIN_ENABLED: "true",
  GOOGLE_CLIENT_ID: "",
  GOOGLE_CLIENT_SECRET: "",
};

export default defineConfig({
  testDir: "e2e",
  workers: 3, // one per file: they use separate accounts
  timeout: 60000,
  expect: { timeout: 15000 },
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: { baseURL: env.BETTER_AUTH_URL, trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: devices["Desktop Chrome"] }],
  webServer: [
    {
      command: "npm run dev:memory",
      cwd: process.env.API_DIR || "../skill-swap-server",
      url: `http://localhost:${api}/health`,
      env: { PORT: String(api), MONGO_PORT: String(mongo), DB_NAME: env.AUTH_DB_NAME, CLIENT_URL: env.BETTER_AUTH_URL },
      timeout: 180000,
    },
    { command: `npm run build && npm run start -- -p ${web}`, url: `${env.BETTER_AUTH_URL}/how-it-works`, env, timeout: 300000 },
  ],
});
