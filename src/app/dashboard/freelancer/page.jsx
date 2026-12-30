import Link from "next/link";
import { ActionList, Empty, PageHeader, Stats } from "@/components/dashboard/parts";
import TaskCard from "@/components/tasks/TaskCard";
import { getPayments } from "@/lib/api/payments";
import { getMySubscription } from "@/lib/api/plans";
import { getMyProposals } from "@/lib/api/proposals";
import { getRecommendedTasks } from "@/lib/api/task";
import { requiredRole } from "@/lib/core/session";
import { money } from "@/lib/format";

export const metadata = { title: "Overview" };

export default async function FreelancerOverviewPage() {
  const [user, proposals, payments, { plan, used }, recommended] = await Promise.all([requiredRole("freelancer"), getMyProposals(), getPayments(), getMySubscription(), getRecommendedTasks()]);
  const total = (escrow) => payments.filter((row) => row.paymentStatus === "paid" && row.escrowStatus === escrow).reduce((sum, row) => sum + row.amount, 0);
  const active = proposals.filter((row) => row.status === "Accepted").map((row) => ({ key: row._id, title: row.taskTitle, text: `${money(row.proposedBudget)} held for you by ${row.clientName}.`, href: `/projects/${row.taskId}`, action: "Open project" }));

  return (
    <>
      <PageHeader title={`Hello, ${user.name.split(" ")[0]}`}><Link href="/tasks" className="btn btn-primary">Browse tasks</Link></PageHeader>
      <Stats items={[["Active projects", active.length], ["Held for you", money(total("held"))], ["Released to you", money(total("released"))], ["Proposals this month", `${used} of ${plan.proposalLimit}`]]} />
      <ActionList title="Active projects" items={active} />
      <section>
        <h2 className="mb-4 text-xl font-bold text-ink">Matched to your skills</h2>
        {!recommended.hasSkills ? <Empty title="Tell us what you're good at" text="Add skills to your profile and matching tasks will appear here." href="/profile" action="Add skills" />
          : recommended.tasks.length === 0 ? <Empty title="No matches right now" text="New tasks that fit your skills will appear here." href="/tasks" action="Browse all tasks" />
          : <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{recommended.tasks.slice(0, 3).map((task) => <TaskCard key={task._id} task={task} />)}</div>}
      </section>
    </>
  );
}
