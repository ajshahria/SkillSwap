"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { sendMessage } from "@/lib/actions/projects";

export default function MessageForm({ taskId }) {
  const router = useRouter();
  const form = useRef(null);
  const [loading, setLoading] = useState(false);

  // The API runs on serverless functions, which cannot hold a socket open, so the page
  // refreshes its data on a timer while it is visible.
  useEffect(() => {
    const timer = setInterval(() => { if (!document.hidden) router.refresh(); }, 15000);
    return () => clearInterval(timer);
  }, [router]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const body = new FormData(event.currentTarget).get("body");
    setLoading(true);
    const { error } = await sendMessage(taskId, body);
    setLoading(false);
    if (error) return toast.error(error);
    form.current.reset();
    router.refresh();
  };

  return (
    <form ref={form} onSubmit={handleSubmit} className="flex items-end gap-2">
      <label className="flex-1 text-sm font-medium text-ink">Message<input name="body" required maxLength={1000} autoComplete="off" className="field mt-1.5" /></label>
      <button type="submit" disabled={loading} className="btn btn-dark">{loading ? "Sending…" : "Send"}</button>
    </form>
  );
}
