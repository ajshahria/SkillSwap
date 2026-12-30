"use server";

import { runAction } from "../core/server";

const id = encodeURIComponent;
export const createTask = async (data) => runAction("/api/tasks", data);
export const updateTask = async (taskId, data) => runAction(`/api/tasks/${id(taskId)}`, data, "PATCH");
export const deleteTask = async (taskId) => runAction(`/api/tasks/${id(taskId)}`, {}, "DELETE");
