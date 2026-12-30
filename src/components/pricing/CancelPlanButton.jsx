"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { cancelSubscription } from "@/lib/actions/subscriptions";

export default function CancelPlanButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const cancel = async () => {
    if (!window.confirm("Cancel your paid plan now? You will move to the Basic plan straight away.")) return;
    setLoading(true);
    const { error } = await cancelSubscription();
    setLoading(false);
    if (error) return toast.error(error);
    toast.success("Plan cancelled. You are on Basic.");
    router.refresh();
  };
  return <button type="button" onClick={cancel} disabled={loading} className="btn btn-outline w-full">{loading ? "Cancelling…" : "Cancel plan"}</button>;
}
