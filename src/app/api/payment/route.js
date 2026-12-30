import { NextResponse } from "next/server";
import { runAction } from "@/lib/core/server";

export async function POST(request) {
  const proposalId = (await request.formData()).get("proposalId");
  const { data, error } = await runAction("/api/payments/checkout", { proposalId });
  const target = error ? new URL(`/dashboard/client/proposals?error=${encodeURIComponent(error)}`, request.url) : data.url;
  return NextResponse.redirect(target, 303);
}
