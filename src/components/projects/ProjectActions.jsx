"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { approveWork, deliverWork, requestChanges, submitReview } from "@/lib/actions/projects";

function useAction() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const run = async (action, success) => {
    setLoading(true);
    const { error } = await action();
    setLoading(false);
    if (error) toast.error(error); else toast.success(success);
    // Refresh either way: an error usually means the project moved on in another tab.
    router.refresh();
    return !error;
  };
  return [loading, run];
}

function Deliver({ taskId, again }) {
  const [loading, run] = useAction();
  return (
    <form onSubmit={(event) => { event.preventDefault(); const url = new FormData(event.currentTarget).get("url"); run(() => deliverWork(taskId, url), "Delivered. The client has been told."); }}>
      <label className="block text-sm font-medium text-ink">Link to the finished work<input name="url" type="url" required placeholder="https://" className="field mt-1.5" /></label>
      <button type="submit" disabled={loading} className="btn btn-primary mt-3">{loading ? "Delivering…" : again ? "Deliver again" : "Deliver work"}</button>
    </form>
  );
}

function Decide({ taskId, amount }) {
  const [loading, run] = useAction();
  const [asking, setAsking] = useState(false);
  if (asking) return (
    <form onSubmit={(event) => { event.preventDefault(); const message = new FormData(event.currentTarget).get("message"); run(() => requestChanges(taskId, message), "Sent. The payment stays held."); }}>
      <label className="block text-sm font-medium text-ink">What should change?<textarea name="message" rows={4} required minLength={10} maxLength={1000} className="field mt-1.5" /></label>
      <div className="mt-3 flex flex-wrap gap-2"><button type="submit" disabled={loading} className="btn btn-dark">{loading ? "Sending…" : "Send request"}</button><button type="button" onClick={() => setAsking(false)} className="btn btn-outline">Back</button></div>
    </form>
  );
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" disabled={loading} onClick={() => run(() => approveWork(taskId), "Approved. The payment is released.")} className="btn btn-primary">{loading ? "Approving…" : `Approve and release ${amount}`}</button>
      <button type="button" disabled={loading} onClick={() => setAsking(true)} className="btn btn-outline">Request changes</button>
    </div>
  );
}

function Review({ taskId }) {
  const [loading, run] = useAction();
  const [rating, setRating] = useState(0);
  return (
    <form onSubmit={(event) => { event.preventDefault(); const comment = new FormData(event.currentTarget).get("comment"); run(() => submitReview(taskId, rating, comment), "Thanks for the review"); }}>
      <fieldset>
        <legend className="text-sm font-medium text-ink">How did it go?</legend>
        <div className="mt-1 flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <label key={star} className="cursor-pointer rounded-lg p-1.5 has-focus-visible:outline-3 has-focus-visible:outline-teal">
              <input type="radio" name="rating" required value={star} checked={rating === star} onChange={() => setRating(star)} className="sr-only" />
              <span className="sr-only">{star} out of 5</span>
              <Star aria-hidden size={26} className={star <= rating ? "fill-amber-400 text-amber-500" : "text-slate-400"} />
            </label>
          ))}
        </div>
      </fieldset>
      <label className="mt-3 block text-sm font-medium text-ink">Review<textarea name="comment" rows={3} required minLength={5} maxLength={500} className="field mt-1.5" /></label>
      <button type="submit" disabled={loading} className="btn btn-primary mt-3">{loading ? "Posting…" : "Post review"}</button>
    </form>
  );
}

export default function ProjectActions({ role, status, taskId, amount, reviewed, again }) {
  if (role === "freelancer" && status === "In Progress") return <Deliver taskId={taskId} again={again} />;
  if (role === "client" && status === "Submitted") return <Decide taskId={taskId} amount={amount} />;
  if (role === "client" && status === "Completed" && !reviewed) return <Review taskId={taskId} />;
  return null;
}
