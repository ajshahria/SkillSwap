import Link from "next/link";
import { Check } from "lucide-react";
import CancelPlanButton from "@/components/pricing/CancelPlanButton";
import { getMySubscription, getPlans } from "@/lib/api/plans";
import { getUserSession } from "@/lib/core/session";
import { money } from "@/lib/format";

export const metadata = { title: "Pricing", description: "Free for clients. Freelancers choose how many proposals they send each month." };

const pace = { freelancer_basic: "About one a week", freelancer_growth: "About one a day", freelancer_elite: "About three a day" };

export default async function PricingPage({ searchParams }) {
  const [{ error }, plans, user] = await Promise.all([searchParams, getPlans(), getUserSession()]);
  const mine = user?.role === "freelancer" ? await getMySubscription() : null;

  return (
      <main className="mx-auto max-w-7xl px-4 py-12">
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
                <div className="mb-8 mt-5 border-t border-line pt-5"><p className="text-lg font-semibold text-ink">{plan.proposalLimit} proposals a month</p><p className="mt-1 text-sm text-muted-ink">{pace[plan.id]}{plan.price > 0 && `, ${money(Math.round(plan.price / plan.proposalLimit * 100) / 100)} each`}</p></div>
                <div className="mt-auto">
                  {current ? <><p className="mb-3 text-sm text-muted-ink">Your plan. {mine.used} of {plan.proposalLimit} used this month.</p>{mine.canCancel && <CancelPlanButton />}</>
                    : !user ? <Link href="/auth/signup?role=freelancer&redirect=/pricing" className={`btn w-full ${plan.price ? "btn-outline" : "btn-primary"}`}>{plan.price ? `Choose ${plan.name}` : "Start free"}</Link>
                    : mine && plan.price > 0 && <form action="/api/checkout_sessions" method="POST"><button name="plan_id" value={plan.id} className="btn btn-primary w-full">Choose {plan.name}</button></form>}
                </div>
              </section>
            );
          })}
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          <section>
            <h2 className="text-2xl font-bold text-ink">In every plan</h2>
            <ul className="mt-4 space-y-3 text-[#334155]">
              {["Tasks matched to your skills, with the reasons shown", "Payment held before you start work", "One page per project for messages, delivery and changes", "Reviews from clients you finished work for"].map((item) => <li key={item} className="flex gap-3 leading-6"><Check size={20} aria-hidden className="mt-0.5 shrink-0 text-teal" /> {item}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-ink">Hiring?</h2>
            <p className="mt-4 max-w-md leading-7 text-[#334155]">You never need a plan. Post as many tasks as you like and pay only the price you agree with a freelancer.</p>
            <Link href="/dashboard/client/post-task" className="btn btn-outline mt-5">Post a task</Link>
          </section>
        </div>
      </main>
  );
}
