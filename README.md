# SkillSwap Client

The Next.js frontend for SkillSwap, a freelance micro-task marketplace where clients publish work, freelancers submit proposals, and approved work is paid through Stripe Checkout.

**Live website:** [https://skillswap-client-bice.vercel.app](https://skillswap-client-bice.vercel.app)

## Features

- Better Auth email/password authentication with Client, Freelancer, and Admin roles
- Protected, role-specific dashboards and blocked-account handling
- Task discovery with search and category filters
- Task publishing, editing, deletion, proposals, acceptance, and delivery workflows
- Server-verified Stripe Checkout completion
- Freelancer profiles, reviews, earnings, and admin management views
- Responsive navy, coral, and teal interface with accessible focus and reduced-motion support

## Main packages

- Next.js 16 and React 19
- Better Auth with the MongoDB adapter
- HeroUI, Tailwind CSS, Framer Motion, and Swiper
- Stripe, Recharts, Lucide, Sonner, and React Toastify

## Local setup

```bash
npm install
copy .env.example .env.local
npm run dev
```

Fill in `.env.local` using the variable names documented in `.env.example`. Never commit real credentials.

## Quality checks

```bash
npm run lint
npm run build
```

The production API is available at [https://skillswap-server-eight.vercel.app](https://skillswap-server-eight.vercel.app).
