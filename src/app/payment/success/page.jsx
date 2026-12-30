import Receipt from "@/components/shared/Receipt";
import { runAction } from "@/lib/core/server";
import { money } from "@/lib/format";

export const metadata = { title: "Payment", robots: { index: false } };

export default async function PaymentSuccessPage({ searchParams }) {
  const { session_id: sessionId } = await searchParams;
  const { data, error } = await runAction("/api/payments/confirm-session", { sessionId });
  if (error) return <Receipt title="We couldn't confirm that yet" text={`${error}. If you were charged, the project starts automatically once Stripe confirms the payment.`} href="/dashboard/client/proposals" action="Back to proposals" />;
  const rows = [["Task", data.taskTitle], ["Freelancer", data.freelancerName], ["Amount", money(data.amount)]];
  if (data.status === "refunded") return <Receipt title="You've been refunded" text="Someone else had already been hired for this task when your payment arrived, so we sent it back." rows={rows} href="/dashboard/client/my-tasks" action="Go to my tasks" />;
  return <Receipt title={`You've hired ${data.freelancerName}`} text="Your payment is held until you approve the finished work." rows={rows} href={`/projects/${data.taskId}`} action="Open the project" />;
}
