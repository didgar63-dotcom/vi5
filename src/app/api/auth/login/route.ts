
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json();
  // Simple stub: accept any username/password for demo purposes
  const { username } = body;
  return NextResponse.json({ ok: true, user: { id: 'demo-user', username } });
}
