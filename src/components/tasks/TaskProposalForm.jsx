"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { submitProposal } from "@/lib/actions/proposals";

export default function TaskProposalForm({ taskId, budget }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [note, setNote] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);
    const { error } = await submitProposal({ taskId, proposedBudget: Number(form.get("budget")), estimatedDays: Number(form.get("days")), coverNote: note });
    setLoading(false);
    if (error) return toast.error(error);
    toast.success("Proposal sent");
    router.push("/dashboard/freelancer/proposals");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-ink">Your price (USD)<input name="budget" type="number" min="1" step="0.01" required defaultValue={budget} className="field mt-1.5" /></label>
        <label className="text-sm font-medium text-ink">Days you need<input name="days" type="number" min="1" required className="field mt-1.5" /></label>
      </div>
      <label className="block text-sm font-medium text-ink">Message to the client
        <textarea rows={6} required minLength={20} maxLength={500} value={note} onChange={(event) => setNote(event.target.value)} aria-describedby="note-help" placeholder="How would you approach this, and what similar work have you done?" className="field mt-1.5" />
      </label>
      <p id="note-help" className="!mt-1.5 text-sm text-muted-ink">{note.length} of 500 characters, at least 20</p>
      <button type="submit" disabled={loading} className="btn btn-primary">{loading ? "Sending…" : "Send proposal"}</button>
    </form>
  );
}
