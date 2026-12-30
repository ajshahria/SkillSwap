import { orNull, protectedFetch, serverFetch } from "../core/server";

export const getTasks = (queryString = "") => serverFetch(`/api/tasks${queryString ? `?${queryString}` : ""}`);
export const getTaskById = (id) => orNull(serverFetch(`/api/tasks/currentTask/${encodeURIComponent(id)}`));
export const getClientTasks = (clientId) => protectedFetch(`/api/tasks/client/${clientId}`);
export const getRecommendedTasks = () => protectedFetch("/api/tasks/recommended");
export const getProject = (id) => orNull(protectedFetch(`/api/projects/${encodeURIComponent(id)}`));
