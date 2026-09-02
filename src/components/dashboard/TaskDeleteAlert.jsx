"use client";

import { deleteTask } from "@/lib/actions/task";
import { AlertDialog, Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

export function TaskDeleteAlert({ task }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteTask(task._id);
      toast.success("Task deleted");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Task could not be deleted");
    } finally {
      setLoading(false);
    }
  };
  return (
    <AlertDialog>
      <Button size="sm" variant="danger" isDisabled={task.status !== "open"}>Delete</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header><AlertDialog.Icon status="danger" /><AlertDialog.Heading>Delete this task?</AlertDialog.Heading></AlertDialog.Header>
            <AlertDialog.Body><p><strong>{task.title}</strong> will be removed. Tasks with an accepted proposal cannot be deleted.</p></AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">Cancel</Button>
              <Button onPress={handleDelete} isLoading={loading} variant="danger">Delete task</Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}
