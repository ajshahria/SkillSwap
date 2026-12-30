import TaskListingContainer from "@/components/tasks/TaskListingContainer";
import { getTasks } from "@/lib/api/task";

export const metadata = {
  title: "Browse tasks",
  description: "Open freelance micro-tasks in development, design, writing and marketing.",
};

export default async function BrowseTasksPage({ searchParams }) {
  const params = await searchParams;
  const read = (key, fallback = "") => (typeof params[key] === "string" ? params[key] : fallback);
  const filters = {
    search: read("search"), category: read("category"), budget: read("budget"),
    status: read("status", "open"), sort: read("sort", "newest"), page: Math.max(1, Number.parseInt(read("page"), 10) || 1),
  };
  const { tasks, total, totalPages } = await getTasks(new URLSearchParams(filters).toString());

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold text-ink sm:text-4xl">Find your next task</h1>
      <TaskListingContainer tasks={tasks} total={total} totalPages={totalPages} filters={filters} />
    </main>
  );
}
