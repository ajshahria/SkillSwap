'use server'
import { serverMutation } from "../core/server"

export const submitProposal = async (proposalData) => {
    return serverMutation('/api/proposals', proposalData);
}

export const rejectProposal = async (proposalId) =>
  serverMutation(`/api/proposals/${proposalId}/reject`, {}, "PATCH");

