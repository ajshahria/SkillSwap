"use server";

import { getUserSession } from "../core/session";
import { runAction, serverFetchAsUser } from "../core/server";

const empty = { unread: 0, items: [] };

export const getNotifications = async () => {
  if (!(await getUserSession())) return empty;
  return serverFetchAsUser("/api/notifications").catch(() => empty);
};
export const markNotificationsRead = async () => runAction("/api/notifications/read", {}, "PATCH");
