import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import TaskProposalForm from "@/components/tasks/TaskProposalForm";
import { getMySubscription } from "@/lib/api/plans";
import { getMyProposals } from "@/lib/api/proposals";
import { getTaskById } from "@/lib/api/task";
import { getUserSession } from "@/lib/core/session";
import { money, shortDate } from "@/lib/format";

export const metadata = { title: "Send a proposal", robots: { index: false } };

export default async function ProposalPage({ params }) {
  const { id } = await params;
  const [user, task] = await Promise.all([getUserSession(), getTaskById(id)]);
  if (!task) notFound();
  if (!user) redirect(`/auth/login?redirect=/tasks/${id}/proposal`);
  if (user.role !== "freelancer") redirect("/unauthorized");
  const [proposals, { plan, used }] = await Promise.all([getMyProposals(), getMySubscription()]);
  const left = Math.max(0, plan.proposalLimit - used);
  const notice = proposals.some((proposal) => proposal.taskId === id) ? ["You have already sent a proposal", "Follow it from your dashboard.", "/dashboard/freelancer/proposals", "My proposals"]
    : task.status !== "open" || task.isExpired ? ["This task is closed", "It no longer takes proposals.", "/tasks", "Browse open tasks"]
    : left === 0 ? ["You have used this month's proposals", `The ${plan.name} plan includes ${plan.proposalLimit} a month.`, "/pricing", "Compare plans"] : null;

  return (
    <main className="mx-auto grid max-w-5xl items-start gap-8 px-4 py-10 lg:grid-cols-[1fr_20rem]">
      <div>
        <h1 className="text-3xl font-bold text-ink">Send a proposal</h1>
        <p className="mt-2 text-muted-ink">For <Link href={`/tasks/${id}`} className="font-semibold text-ink underline underline-offset-4">{task.title}</Link></p>
        <div className="panel mt-6">
          {notice ? (
            <><h2 className="text-xl font-bold text-ink">{notice[0]}</h2><p className="mt-2 text-muted-ink">{notice[1]}</p><Link href={notice[2]} className="btn btn-primary mt-5">{notice[3]}</Link></>
          ) : <TaskProposalForm taskId={id} budget={task.budget} />}
        </div>
      </div>
      <aside className="panel text-sm">
        <h2 className="text-lg font-bold text-ink">The brief</h2>
        <p className="mt-2 leading-6 text-muted-ink">{task.description}</p>
        <dl className="mt-4 space-y-2 border-t border-line pt-4">
          {[["Budget", money(task.budget)], ["Due", shortDate(task.deadline)], ["Client", task.clientName], ["Proposals left", `${left} of ${plan.proposalLimit}`]].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4"><dt className="text-muted-ink">{label}</dt><dd className="font-semibold text-ink">{value}</dd></div>
          ))}
        </dl>
      </aside>
    </main>
  );
}
