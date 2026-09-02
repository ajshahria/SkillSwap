"use client";

import { updateTask } from "@/lib/actions/task";
import { Button, Modal } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

export function EditTaskDialog({ task }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (event) => {
    event.preventDefault(); setLoading(true);
    const form = new FormData(event.currentTarget);
    try {
      await updateTask(task._id, {
        title: form.get("title"), category: form.get("category"), description: form.get("description"),
        budget: Number(form.get("budget")), deadline: form.get("deadline"),
      });
      toast.success("Task updated"); router.refresh();
    } catch (error) { toast.error(error.message || "Task could not be updated"); }
    finally { setLoading(false); }
  };
  return (
    <Modal>
      <Button size="sm" variant="secondary" isDisabled={task.status !== "open"}>Edit</Button>
      <Modal.Backdrop><Modal.Container><Modal.Dialog className="sm:max-w-xl"><Modal.CloseTrigger />
        <Modal.Header><Modal.Heading>Edit task</Modal.Heading></Modal.Header>
        <Modal.Body><form id={`edit-${task._id}`} onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-medium">Title<input name="title" required minLength={4} maxLength={120} defaultValue={task.title} className="mt-1 w-full rounded-xl border p-3" /></label>
          <label className="block text-sm font-medium">Category<select name="category" defaultValue={task.category} className="mt-1 w-full rounded-xl border p-3">{["Design", "Writing", "Development", "Marketing", "Other"].map((value) => <option key={value}>{value}</option>)}</select></label>
          <label className="block text-sm font-medium">Description<textarea name="description" required minLength={20} maxLength={4000} defaultValue={task.description} rows={5} className="mt-1 w-full rounded-xl border p-3" /></label>
          <div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm font-medium">Budget<input name="budget" type="number" min="1" required defaultValue={task.budget} className="mt-1 w-full rounded-xl border p-3" /></label><label className="block text-sm font-medium">Deadline<input name="deadline" type="date" required defaultValue={new Date(task.deadline).toISOString().slice(0, 10)} className="mt-1 w-full rounded-xl border p-3" /></label></div>
        </form></Modal.Body>
        <Modal.Footer><Button slot="close" variant="secondary">Cancel</Button><Button type="submit" form={`edit-${task._id}`} isLoading={loading} className="bg-emerald-700 text-white">Save changes</Button></Modal.Footer>
      </Modal.Dialog></Modal.Container></Modal.Backdrop>
    </Modal>
  );
}
