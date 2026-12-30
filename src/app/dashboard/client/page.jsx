import Link from "next/link";
import { ActionList, Empty, PageHeader, Stats } from "@/components/dashboard/parts";
import { getPayments } from "@/lib/api/payments";
import { getMyProposals } from "@/lib/api/proposals";
import { getClientTasks } from "@/lib/api/task";
import { requiredRole } from "@/lib/core/session";
import { money } from "@/lib/format";

export const metadata = { title: "Overview" };

export default async function ClientOverviewPage() {
  const user = await requiredRole("client");
  const [tasks, proposals, payments] = await Promise.all([getClientTasks(user.id), getMyProposals(), getPayments()]);
  const total = (escrow) => payments.filter((row) => row.paymentStatus === "paid" && row.escrowStatus === escrow).reduce((sum, row) => sum + row.amount, 0);
  const by = (status) => tasks.filter((task) => task.status === status);
  const pending = by("open").map((task) => [task, proposals.filter((row) => row.taskId === task._id && row.status === "pending").length]).filter(([, count]) => count);
  const waiting = [
    ...by("Submitted").map((task) => ({ key: task._id, title: task.title, text: "Work was delivered and is waiting for your decision.", href: `/projects/${task._id}`, action: "Review work" })),
    ...pending.map(([task, count]) => ({ key: task._id, title: task.title, text: `${count} proposal${count === 1 ? "" : "s"} to compare.`, href: "/dashboard/client/proposals", action: "See proposals" })),
  ];
  const active = by("In Progress").map((task) => ({ key: task._id, title: task.title, text: "The freelancer is working on this.", href: `/projects/${task._id}`, action: "Open project" }));

  return (
    <>
      <PageHeader title={`Hello, ${user.name.split(" ")[0]}`}><Link href="/dashboard/client/post-task" className="btn btn-primary">Post a task</Link></PageHeader>
      <Stats items={[["Open tasks", by("open").length], ["Active projects", by("In Progress").length + by("Submitted").length], ["Held until approval", money(total("held"))], ["Released", money(total("released"))]]} />
      {tasks.length === 0 ? <Empty title="Post your first task" text="Describe what you need, set a budget, and freelancers will send you proposals." href="/dashboard/client/post-task" action="Post a task" />
        : waiting.length === 0 && active.length === 0 && <Empty title="Nothing needs you right now" text="New proposals and delivered work will appear here." />}
      <ActionList title="Waiting for you" items={waiting} />
      <ActionList title="In progress" items={active} />
    </>
  );
}
