import { NextResponse } from "next/server";
import { demoEnabled, signInAsDemo } from "@/lib/demo";

export async function POST(request) {
  if (!demoEnabled() || request.headers.get("sec-fetch-site") === "cross-site") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }
  const role = String((await request.formData()).get("role"));
  const signIn = await signInAsDemo(role);
  if (!signIn?.ok) return NextResponse.redirect(new URL("/auth/login?demo=unavailable", request.url), 303);
  const response = NextResponse.redirect(new URL(`/dashboard/${role}`, request.url), 303);
  for (const cookie of signIn.headers.getSetCookie()) response.headers.append("set-cookie", cookie);
  return response;
}
