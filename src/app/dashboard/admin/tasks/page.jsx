import Link from "next/link";
import { DataTable, Empty, PageHeader } from "@/components/dashboard/parts";
import { TaskDeleteAlert } from "@/components/dashboard/TaskDeleteAlert";
import StatusBadge from "@/components/shared/StatusBadge";
import { getTasks } from "@/lib/api/task";
import { money, shortDate } from "@/lib/format";

export const metadata = { title: "Manage tasks" };

export default async function AdminTasksPage({ searchParams }) {
  const page = Math.max(1, Number.parseInt((await searchParams).page, 10) || 1);
  const { tasks, total, totalPages } = await getTasks(`limit=25&page=${page}`);
  return (
    <>
      <PageHeader title="Tasks" text={`${total} in total. A task can be removed until someone is hired for it.`} />
      {tasks.length === 0 ? <Empty title="No tasks here" text="There is nothing on this page." />
        : <DataTable caption="Tasks" columns={["Task", "Client", "Budget", "Posted", "Status", "Actions"]} rows={tasks.map((task) => ({ key: task._id, cells: [<Link key="task" href={`/tasks/${task._id}`} className="underline-offset-4 hover:underline">{task.title}</Link>, task.clientName, money(task.budget), shortDate(task.createdAt), <StatusBadge key="status" status={task.isExpired ? "expired" : task.status} />, task.status === "open" ? <TaskDeleteAlert key="delete" task={task} /> : <Link key="open" href={`/projects/${task._id}`} className="font-semibold text-[#a63523] underline underline-offset-4">Open project</Link>] }))} />}
      {totalPages > 1 && (
        <nav aria-label="Pages" className="flex items-center gap-4 text-sm">
          {page > 1 && <Link href={`?page=${page - 1}`} className="btn btn-outline">Previous</Link>}
          <span className="text-muted-ink">Page {page} of {totalPages}</span>
          {page < totalPages && <Link href={`?page=${page + 1}`} className="btn btn-outline">Next</Link>}
        </nav>
      )}
    </>
  );
}
