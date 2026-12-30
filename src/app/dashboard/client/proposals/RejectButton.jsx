"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { rejectProposal } from "@/lib/actions/proposals";

export default function RejectButton({ proposal }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const reject = async () => {
    setLoading(true);
    const { error } = await rejectProposal(proposal._id);
    setLoading(false);
    if (error) return toast.error(error);
    toast.success(`${proposal.freelancerName} has been told`);
    router.refresh();
  };
  return <button type="button" onClick={reject} disabled={loading} className="btn btn-outline">{loading ? "Declining…" : "Decline"}</button>;
}
