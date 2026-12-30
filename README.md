# SkillSwap

[![CI](https://github.com/ajshahria/SkillSwap/actions/workflows/ci.yml/badge.svg)](https://github.com/ajshahria/SkillSwap/actions/workflows/ci.yml)

A freelance marketplace for small tasks. Clients post work and hire. Freelancers deliver. The payment is held until the client approves.

**[Open the live app](https://skillswap-client-bice.vercel.app)** · [API repository](https://github.com/ajshahria/SkillSwap-server)

![A project waiting for the client's decision: approve and release the payment, or request changes](docs/screenshots/project.png)

| Client dashboard | Tasks matched to a freelancer's skills |
| --- | --- |
| ![Client dashboard listing work waiting for a decision](docs/screenshots/dashboard.png) | ![Freelancer dashboard with matched tasks](docs/screenshots/matches.png) |

## What you can do

- **Client:** post a task, compare proposals, hire through Stripe Checkout, then approve the work or ask for changes.
- **Freelancer:** get tasks matched to your skills, send proposals, deliver work and track held and released earnings.
- **Admin:** manage users and tasks, and see every transaction, including refunds.
- **Both sides** share a project room with a timeline, messages and notifications.

## How it fits together

```mermaid
flowchart LR
    Browser --> Next[Next.js app]
    Next -- "short-lived JWT" --> API[Express API]
    Next -- "accounts and sessions" --> DB[(MongoDB)]
    API --> DB
    API -- "verifies tokens with /api/auth/jwks" --> Next
    API -- "creates checkout" --> Stripe
    Stripe -- "signed webhook" --> API
```

Pages are server components that call the API from the server, so tokens never reach browser code. Changes go through server actions that each do one thing.

## Decisions and trade-offs

| Decision | Why | What it costs |
| --- | --- | --- |
| Stripe webhook and success page call the same fulfilment code | A closed tab cannot lose a payment, and repeated events are harmless | Needs a transaction, so MongoDB must be a replica set |
| Held and released funds are a ledger | Real payouts need verified Stripe Connect accounts | No money moves. The app says so |
| The project page refreshes every 15 seconds | The API runs on serverless functions, which cannot keep sockets open | Messages can arrive up to 15 seconds late |
| Skill matching is simple overlap, with the matching skills shown | People can see why a task was suggested | "JS" and "JavaScript" do not match |
| Sessions are cached for five minutes | Fewer database reads for page loads | A blocked user may still see cached pages, but the API refuses them at once |

## Tests

```bash
npm run lint
npm run test:e2e
```

The end-to-end tests build the app and run it with the real API on an in-memory database. They cover a project from posted task to released payment and review, attempts to gain admin access, blocked accounts, redirects to other sites, automated WCAG AA checks, and layouts at 360px. Stripe's side is played by a signed webhook event, so no Stripe account is needed.

To run them, clone [SkillSwap-server](https://github.com/ajshahria/SkillSwap-server) next to this folder as `skill-swap-server` and run `npm install` in both. The first time, also run `npx playwright install chromium`.

## Run it locally

You need Node 22 and a MongoDB replica set, such as a free Atlas cluster, shared with the API.

```bash
npm install
cp .env.example .env.local   # then fill it in
npm run dev
```

## Built with

Next.js 16, React 19, Better Auth, Tailwind CSS 4, HeroUI and Playwright. The API uses Express 5, MongoDB and Stripe.

The [plan](docs/PLAN.md) covers the research, the audit and what was left out on purpose.
