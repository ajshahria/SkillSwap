import Link from "next/link";
import { Empty, PageHeader } from "@/components/dashboard/parts";
import TaskCard from "@/components/tasks/TaskCard";
import { getRecommendedTasks, getTasks } from "@/lib/api/task";

export const metadata = { title: "Find tasks" };

export default async function OpenTasksPage() {
  const [recommended, { tasks }] = await Promise.all([getRecommendedTasks(), getTasks("status=open&limit=9")]);
  const matched = new Set(recommended.tasks.map((task) => task._id));
  const others = tasks.filter((task) => !matched.has(task._id));
  return (
    <>
      <PageHeader title="Find tasks"><Link href="/tasks" className="btn btn-outline">Search all tasks</Link></PageHeader>
      {recommended.tasks.length > 0 && <section><h2 className="mb-4 text-xl font-bold text-ink">Matched to your skills</h2><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{recommended.tasks.map((task) => <TaskCard key={task._id} task={task} />)}</div></section>}
      {others.length > 0 && <section><h2 className="mb-4 text-xl font-bold text-ink">Other new tasks</h2><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{others.map((task) => <TaskCard key={task._id} task={task} />)}</div></section>}
      {!matched.size && !others.length && <Empty title="No open tasks right now" text="Check back soon, or add more skills to your profile." href="/profile" action="Edit profile" />}
    </>
  );
}
