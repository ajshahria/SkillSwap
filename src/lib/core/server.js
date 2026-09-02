"use server";

import { redirect } from "next/navigation";
import { getTokenServer } from "../getTokenSession";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export const authHeader = async () => {
  const token = await getTokenServer();
  return token ? { authorization: `Bearer ${token}` } : {};
};

export const getTasks = async (queryString = "") => {
  return serverFetch(`/api/tasks${queryString ? `?${queryString}` : ""}`);
};

export const serverFetch = async (path) => {
    const res = await fetch(`${baseUrl}${path}`, { cache: "no-store" });
    return parseResponse(res)
}

export const protectedFetch = async (path) => {
    const res = await fetch(`${baseUrl}${path}`,
        {
            headers: await authHeader()
        }
    ); 
    // handle 401, 403
    return handleStatusCode(res)
}

export const serverMutation = async (path, data , method= "POST") => {
    const res = await fetch(`${baseUrl}${path}`, {
        method: method,
        headers: {
            "Content-type": "application/json",
            ... await authHeader()
        },
        body: JSON.stringify(data),
    })
    // handle 401, 404, 403

    return handleStatusCode(res);
}
 
const parseResponse = async (res) => {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

const handleStatusCode = async res => {
     if (res.status === 401) {
        redirect("/auth/login")
    } else if (res.status === 403) {
        redirect('/forbidden')
    }
    return parseResponse(res)
}
