import "server-only";
import { headers } from "next/headers";
import { auth } from "./auth";

export const getTokenServer = async () => {
  const requestHeaders = await headers();
  if (!(await auth.api.getSession({ headers: requestHeaders }))) return null;
  const { token } = await auth.api.getToken({ headers: requestHeaders });
  return token || null;
};
