# Portfolio upgrade plan

Goal: a reviewer with three minutes can open the live site, try the product without
signing up, and find evidence in the repo that it was engineered, not just assembled.

## What the research says

- Reviewers rarely run code locally, so the deployed app has to work and show real-looking data.
- Tests, a green CI check and visible trade-offs separate strong repositories from feature lists.
- A signup wall loses visitors: offer one-click demo access.
- Stripe fulfilment belongs in webhooks, and must be idempotent because it can run more than once.
- Real marketplaces hold funds until the client approves the work, and allow change requests.

## What the audit found

| Severity | Finding |
| --- | --- |
| Critical | Account roles were not protected on the server |
| High | Blocking was only checked by the login form, so it could be skipped |
| High | Payments were recorded only if the browser returned from Stripe |
| High | Two payments for one task could both succeed, with no refund |
| High | Paid deliverable links and user emails were public |
| Medium | Subscription checkout called two API routes that did not exist |
| Medium | Work was "Completed" as soon as the freelancer submitted a link |
| Medium | An invalid task URL crashed the page; admin totals only counted nine tasks |
| Medium | Invented statistics, testimonials and ratings |

## Tasks

1. **API security**: public serializers, input whitelists, escaped search, generic 500s. Verify: integration tests.
2. **Payments**: signed webhook, one transactional fulfilment function, automatic refund for a lost race. Verify: tests replay events and race two payments.
3. **Workflow**: `open -> In Progress -> Submitted -> Completed`, with change requests and held funds. Verify: lifecycle test.
4. **Collaboration**: one `events` collection powers the timeline, messages and notifications. Verify: access tests.
5. **Matching**: explainable skill match for freelancers. Verify: unit tests.
6. **Plans**: working subscriptions with enforced monthly proposal limits. Verify: quota test.
7. **Demo**: one-click demo accounts, read-only admin, resettable seed. Verify: end-to-end test.
8. **Client security**: lock role fields, enforce blocking in auth, safe redirects. Verify: end-to-end exploit test.
9. **Client experience**: project room, notifications, honest home page, error states, SEO. Verify: browser check.
10. **Evidence**: CI in both repositories, README with architecture and trade-offs.

## Not doing

- Real bank payouts (Stripe Connect needs verified accounts). Held and released funds are a ledger, and the UI says so.
- WebSockets: the API runs on serverless functions, so the UI refreshes on an interval.
- A TypeScript rewrite: large diff, no user-visible gain in this pass.
