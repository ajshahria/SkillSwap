"use server";

import { runAction } from "../core/server";

const id = encodeURIComponent;
export const deliverWork = async (taskId, url) => runAction(`/api/projects/${id(taskId)}/deliver`, { deliverable_url: url }, "PATCH");
export const requestChanges = async (taskId, message) => runAction(`/api/projects/${id(taskId)}/request-changes`, { message }, "PATCH");
export const approveWork = async (taskId) => runAction(`/api/projects/${id(taskId)}/approve`, {}, "PATCH");
export const sendMessage = async (taskId, body) => runAction(`/api/projects/${id(taskId)}/messages`, { body });
export const submitReview = async (taskId, rating, comment) => runAction("/api/reviews", { taskId, rating, comment });
