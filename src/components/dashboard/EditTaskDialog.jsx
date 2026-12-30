"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "@heroui/react";
import { toast } from "sonner";
import TaskFields, { readTask } from "./TaskFields";
import { updateTask } from "@/lib/actions/task";

export function EditTaskDialog({ task }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (event) => {
    event.preventDefault();
    const changes = readTask(new FormData(event.currentTarget));
    setLoading(true);
    const { error } = await updateTask(task._id, changes);
    setLoading(false);
    if (error) return toast.error(error);
    toast.success("Task updated");
    setOpen(false);
    router.refresh();
  };
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label={`Edit ${task.title}`} className="btn btn-outline">Edit</button>
      <Modal.Backdrop isOpen={open} onOpenChange={setOpen}>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-2xl">
            <Modal.CloseTrigger />
            <Modal.Header><Modal.Heading>Edit task</Modal.Heading></Modal.Header>
            <Modal.Body><form id={`edit-${task._id}`} onSubmit={handleSubmit} className="p-1"><TaskFields task={task} /></form></Modal.Body>
            <Modal.Footer>
              <button type="button" onClick={() => setOpen(false)} className="btn btn-outline">Cancel</button>
              <button type="submit" form={`edit-${task._id}`} disabled={loading} className="btn btn-primary">{loading ? "Saving…" : "Save changes"}</button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </>
  );
}
