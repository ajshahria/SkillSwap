"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import TaskFields, { readTask } from "@/components/dashboard/TaskFields";
import { createTask } from "@/lib/actions/task";

export default function PostTaskForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (event) => {
    event.preventDefault();
    const task = readTask(new FormData(event.currentTarget));
    setLoading(true);
    const { error } = await createTask(task);
    setLoading(false);
    if (error) return toast.error(error);
    toast.success("Task posted");
    router.push("/dashboard/client/my-tasks");
  };
  return (
    <form onSubmit={handleSubmit} className="panel max-w-3xl">
      <TaskFields />
      <button type="submit" disabled={loading} className="btn btn-primary mt-6">{loading ? "Posting…" : "Post task"}</button>
    </form>
  );
}
