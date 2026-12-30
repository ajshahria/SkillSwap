import { serverFetch } from "../core/server";

export const getStats = () => serverFetch("/api/stats");
