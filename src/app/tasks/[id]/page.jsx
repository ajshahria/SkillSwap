import { cache } from "react";
import { notFound } from "next/navigation";
import TaskDetailsClient from "@/components/tasks/TaskDetailsClient";
import { getTaskById } from "@/lib/api/task";

const loadTask = cache(getTaskById);

export async function generateMetadata({ params }) {
  const task = await loadTask((await params).id);
  if (!task) return { title: "Task not found" };
  return { title: task.title, description: task.description.slice(0, 155) };
}

export default async function TaskDetailsPage({ params }) {
  const task = await loadTask((await params).id);
  if (!task) notFound();
  return <TaskDetailsClient task={task} />;
}
