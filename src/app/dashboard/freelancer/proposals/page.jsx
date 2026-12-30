import Link from "next/link";
import { DataTable, Empty, PageHeader } from "@/components/dashboard/parts";
import StatusBadge from "@/components/shared/StatusBadge";
import { getMyProposals } from "@/lib/api/proposals";
import { money, shortDate } from "@/lib/format";

export const metadata = { title: "My proposals" };

export default async function MyProposalsPage() {
  const proposals = await getMyProposals();
  const href = (row) => (["Accepted", "Completed"].includes(row.status) ? `/projects/${row.taskId}` : `/tasks/${row.taskId}`);
  return (
    <>
      <PageHeader title="My proposals" />
      {proposals.length === 0 ? <Empty title="No proposals yet" text="Find a task that fits and tell the client how you would do it." href="/dashboard/freelancer/tasks" action="Find tasks" />
        : <DataTable caption="My proposals" columns={["Task", "Your price", "Days", "Sent", "Status"]} rows={proposals.map((row) => ({ key: row._id, cells: [<Link key="task" href={href(row)} className="underline-offset-4 hover:underline">{row.taskTitle}</Link>, money(row.proposedBudget), row.estimatedDays, shortDate(row.submittedAt), <StatusBadge key="status" status={row.status} />] }))} />}
    </>
  );
}
