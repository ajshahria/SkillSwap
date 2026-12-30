import { ActionList, Empty, PageHeader } from "@/components/dashboard/parts";
import { getMyProposals } from "@/lib/api/proposals";
import { money, shortDate } from "@/lib/format";

export const metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const proposals = await getMyProposals();
  const list = (status, text) => proposals.filter((row) => row.status === status).map((row) => ({ key: row._id, title: row.taskTitle, text: text(row), href: `/projects/${row.taskId}`, action: "Open project" }));
  const active = list("Accepted", (row) => `${money(row.proposedBudget)} held for you by ${row.clientName}.`);
  const completed = list("Completed", (row) => `${money(row.proposedBudget)} from ${row.clientName}, finished ${shortDate(row.completionDate)}.`);
  return (
    <>
      <PageHeader title="Projects" />
      {!active.length && !completed.length && <Empty title="No projects yet" text="When a client hires you, the project opens here." href="/dashboard/freelancer/tasks" action="Find tasks" />}
      <ActionList title="Active" items={active} />
      <ActionList title="Finished" items={completed} />
    </>
  );
}
