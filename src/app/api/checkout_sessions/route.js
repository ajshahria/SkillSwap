import { NextResponse } from "next/server";
import { runAction } from "@/lib/core/server";

export async function POST(request) {
  const planId = (await request.formData()).get("plan_id");
  const { data, error } = await runAction("/api/subscriptions/checkout", { planId });
  const target = error ? new URL(`/pricing?error=${encodeURIComponent(error)}`, request.url) : data.url;
  return NextResponse.redirect(target, 303);
}
