import "server-only";
import { redirect, unstable_rethrow } from "next/navigation";
import { getTokenServer } from "../getTokenSession";

// "server-only", not "use server": exported "use server" functions become public endpoints,
// and one that takes a path would let anyone make this server send requests for them.
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export class ApiError extends Error {
  constructor(status, message, code) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function request(path, { data, method = "GET", auth = false } = {}) {
  const token = auth ? await getTokenServer() : null;
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    cache: "no-store",
    headers: {
      ...(data ? { "Content-Type": "application/json" } : {}),
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
    body: data ? JSON.stringify(data) : undefined,
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (auth && res.status === 401) redirect("/auth/login");
    throw new ApiError(res.status, body.message || `Request failed (${res.status})`, body.details?.code);
  }
  return body;
}

export const serverFetch = (path) => request(path);

export async function protectedFetch(path) {
  try {
    return await request(path, { auth: true });
  } catch (error) {
    if (error.status === 403) redirect("/forbidden");
    throw error;
  }
}

// Background reads: the caller decides what a failure means.
export const serverFetchAsUser = (path) => request(path, { auth: true });

export const serverMutation = (path, data, method = "POST") => request(path, { data, method, auth: true });

// For pages: a missing or malformed id is a 404, anything else is a real failure.
export async function orNull(promise) {
  try {
    return await promise;
  } catch (error) {
    unstable_rethrow(error);
    if (error.status === 404 || error.status === 400) return null;
    throw error;
  }
}

// For server actions: Next.js hides thrown messages in production, so return them instead.
export async function runAction(path, data = {}, method = "POST") {
  try {
    return { data: await serverMutation(path, data, method) };
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof ApiError && error.status < 500) return { error: error.message, code: error.code };
    console.error(error);
    return { error: "Something went wrong. Please try again." };
  }
}
