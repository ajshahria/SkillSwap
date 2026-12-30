import Link from "next/link";
import { EditTaskDialog } from "@/components/dashboard/EditTaskDialog";
import { TaskDeleteAlert } from "@/components/dashboard/TaskDeleteAlert";
import { DataTable, Empty, PageHeader } from "@/components/dashboard/parts";
import StatusBadge from "@/components/shared/StatusBadge";
import { getClientTasks } from "@/lib/api/task";
import { requiredRole } from "@/lib/core/session";
import { money, shortDate } from "@/lib/format";

export const metadata = { title: "My tasks" };

export default async function MyTasksPage() {
  const user = await requiredRole("client");
  const tasks = await getClientTasks(user.id);
  const isExpired = (task) => task.status === "open" && new Date(task.deadline) < new Date();

  return (
    <>
      <PageHeader title="My tasks" text="You can edit or delete a task until you hire someone for it."><Link href="/dashboard/client/post-task" className="btn btn-primary">Post a task</Link></PageHeader>
      {tasks.length === 0 ? <Empty title="No tasks yet" text="Everything you post will be listed here." href="/dashboard/client/post-task" action="Post a task" /> : (
        <DataTable caption="My tasks" columns={["Task", "Budget", "Due", "Status", "Actions"]} rows={tasks.map((task) => ({
          key: task._id,
          cells: [
            <Link key="title" href={task.status === "open" ? `/tasks/${task._id}` : `/projects/${task._id}`} className="underline-offset-4 hover:underline">{task.title}</Link>,
            money(task.budget), shortDate(task.deadline), <StatusBadge key="status" status={isExpired(task) ? "expired" : task.status} />,
            task.status === "open" ? <span key="actions" className="flex gap-2"><EditTaskDialog task={task} /><TaskDeleteAlert task={task} /></span>
              : <Link key="actions" href={`/projects/${task._id}`} className="font-semibold text-[#a63523] underline underline-offset-4">Open project</Link>,
          ],
        }))} />
      )}
    </>
  );
}
