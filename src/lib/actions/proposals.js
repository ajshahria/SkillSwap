"use server";

import { runAction } from "../core/server";

export const submitProposal = async (data) => runAction("/api/proposals", data);
export const rejectProposal = async (proposalId) => runAction(`/api/proposals/${encodeURIComponent(proposalId)}/reject`, {}, "PATCH");
