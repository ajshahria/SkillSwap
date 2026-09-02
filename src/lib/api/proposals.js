import { protectedFetch } from "../core/server"

export const getProposalsByClientId = async (clientId) => {
    return protectedFetch(`/api/proposals?clientId=${clientId}`)
}

export const getProposalsByFreelancerEmail = async (freelancerEmail) => {
    return protectedFetch(`/api/proposals?freelancerEmail=${freelancerEmail}`)
}

