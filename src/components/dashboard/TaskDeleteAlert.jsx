"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertDialog } from "@heroui/react";
import { toast } from "sonner";
import { deleteTask } from "@/lib/actions/task";

export function TaskDeleteAlert({ task }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleDelete = async () => {
    setLoading(true);
    const { error } = await deleteTask(task._id);
    setLoading(false);
    if (error) return toast.error(error);
    toast.success("Task deleted");
    setOpen(false);
    router.refresh();
  };
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={`Delete ${task.title}`} className="btn btn-outline text-red-700">Delete</button>
      <AlertDialog.Backdrop isOpen={open} onOpenChange={setOpen}>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-md">
            <AlertDialog.Header><AlertDialog.Heading>Delete this task?</AlertDialog.Heading></AlertDialog.Header>
            <AlertDialog.Body><p>{task.title} and any proposals for it will be removed. This can&apos;t be undone.</p></AlertDialog.Body>
            <AlertDialog.Footer>
              <button type="button" onClick={() => setOpen(false)} className="btn btn-outline">Keep task</button>
              <button type="button" onClick={handleDelete} disabled={loading} className="btn bg-red-700 text-white hover:bg-red-800">{loading ? "Deleting…" : "Delete task"}</button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </>
  );
}
