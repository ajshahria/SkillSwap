import { protectedFetch } from "../core/server";

// The API scopes the list to whoever is signed in.
export const getMyProposals = () => protectedFetch("/api/proposals");
