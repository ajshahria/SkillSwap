"use server";

import { runAction } from "../core/server";

export const updateUserBlockStatus = async (userId, isBlocked) => runAction(`/api/users/${encodeURIComponent(userId)}/block`, { isBlocked }, "PATCH");
export const updateProfile = async (userId, data) => runAction(`/api/users/${encodeURIComponent(userId)}`, data, "PATCH");
