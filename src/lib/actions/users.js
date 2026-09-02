"use server"

import { serverMutation } from "../core/server";

export const updateUserBlockStatus = async (id, isBlocked) => {
  return await serverMutation(
    `/api/users/${id}/block`,
    { isBlocked },
    "PATCH"
  );
};

export const updateProfile = async (id, data) => serverMutation(`/api/users/${id}`, data, "PATCH");
