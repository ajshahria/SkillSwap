import { protectedFetch, serverFetch } from "../core/server";

export const getPlans = () => serverFetch("/api/plans");
export const getMySubscription = () => protectedFetch("/api/subscriptions/me");
