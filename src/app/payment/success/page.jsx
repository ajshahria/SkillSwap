import Link from "next/link";
import { serverMutation } from "@/lib/core/server";

export default async function PaymentSuccessPage({ searchParams }) {
  const { session_id: sessionId } = await searchParams;
  if (!sessionId) {
    return <main className="mx-auto max-w-lg px-6 py-24 text-center"><h1 className="text-2xl font-bold">Invalid payment return</h1><Link href="/dashboard/client/proposals">Return to proposals</Link></main>;
  }
  const payment = await serverMutation("/api/payments/confirm-session", { sessionId });
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-emerald-50 px-4">
      <section className="w-full max-w-lg rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-700">✓</div>
        <h1 className="text-3xl font-bold text-slate-900">Payment successful</h1>
        <p className="mt-2 text-slate-500">The task is now in progress and the selected freelancer can begin work.</p>
        <dl className="my-7 space-y-3 rounded-2xl bg-slate-50 p-5 text-left">
          <div><dt className="text-xs uppercase text-slate-400">Task</dt><dd className="font-semibold text-slate-800">{payment.taskTitle}</dd></div>
          <div><dt className="text-xs uppercase text-slate-400">Freelancer</dt><dd className="font-semibold text-slate-800">{payment.freelancerName}</dd></div>
          <div><dt className="text-xs uppercase text-slate-400">Amount paid</dt><dd className="text-xl font-bold text-emerald-700">${payment.amount}</dd></div>
        </dl>
        <Link href="/dashboard/client" className="inline-flex w-full justify-center rounded-xl bg-emerald-700 px-4 py-3 font-semibold text-white">Go to Dashboard</Link>
      </section>
    </main>
  );
}
