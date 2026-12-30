import Receipt from "@/components/shared/Receipt";
import { runAction } from "@/lib/core/server";

export const metadata = { title: "Your plan", robots: { index: false } };

export default async function PlanSuccessPage({ searchParams }) {
  const { session_id: sessionId } = await searchParams;
  const { data, error } = await runAction("/api/subscriptions/confirm", { sessionId });
  if (error) return <Receipt title="We couldn't confirm that yet" text={`${error}. If you were charged, your plan updates automatically once Stripe confirms the payment.`} href="/pricing" action="Back to pricing" />;
  return <Receipt title={`You're on ${data.planName}`} text="Your new monthly proposal limit is active." href="/dashboard/freelancer/tasks" action="Find tasks" />;
}
