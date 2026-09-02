import { NextResponse } from 'next/server'
import { serverMutation } from '@/lib/core/server'

export async function POST(request) {
  const formData = await request.formData();
  const proposalId = formData.get("proposalId");
  const session = await serverMutation('/api/payments/checkout', { proposalId });
  return NextResponse.redirect(session.url, 303)
}
