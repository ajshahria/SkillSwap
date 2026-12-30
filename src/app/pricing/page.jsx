import Link from "next/link";
import CancelPlanButton from "@/components/pricing/CancelPlanButton";
import Footer from "@/components/shared/Footer";
import { getMySubscription, getPlans } from "@/lib/api/plans";
import { getUserSession } from "@/lib/core/session";
import { money } from "@/lib/format";

export const metadata = { title: "Pricing", description: "Free for clients. Freelancers choose how many proposals they send each month." };

export default async function PricingPage({ searchParams }) {
  const [{ error }, plans, user] = await Promise.all([searchParams, getPlans(), getUserSession()]);
  const mine = user?.role === "freelancer" ? await getMySubscription() : null;

  return (
    <>
      <main className="mx-auto max-w-5xl px-4 py-12">
        <h1 className="text-3xl font-bold text-ink sm:text-4xl">Free for clients. Freelancers pay for reach.</h1>
        <p className="mt-3 max-w-xl text-muted-ink">Posting tasks and hiring costs nothing. Plans only change how many proposals a freelancer can send each month.</p>
        {error && <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-900">{String(error)}</p>}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {plans.map((plan) => {
            const current = mine?.plan.id === plan.id;
            return (
              <section key={plan.id} className={`panel flex flex-col ${current ? "border-ink" : ""}`}>
                <h2 className="text-xl font-bold text-ink">{plan.name}</h2>
                <p className="mt-3"><span className="font-display text-4xl font-bold text-ink">{plan.price ? money(plan.price) : "Free"}</span>{plan.price > 0 && <span className="text-muted-ink"> a month</span>}</p>
                <p className="mb-8 mt-4 text-ink">{plan.proposalLimit} proposals a month</p>
                <div className="mt-auto">
                  {current ? <><p className="mb-3 text-sm text-muted-ink">Your plan. {mine.used} of {plan.proposalLimit} used this month.</p>{mine.canCancel && <CancelPlanButton />}</>
                    : !user ? <Link href="/auth/signup?redirect=/pricing" className="btn btn-outline w-full">Sign up</Link>
                    : mine && plan.price > 0 && <form action="/api/checkout_sessions" method="POST"><button name="plan_id" value={plan.id} className="btn btn-primary w-full">Choose {plan.name}</button></form>}
                </div>
              </section>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
