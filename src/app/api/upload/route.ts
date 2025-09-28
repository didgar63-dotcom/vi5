
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  // This is an upload stub for demo. In production replace with S3 or signed upload.
  return NextResponse.json({ ok: true, jobId: 'job-2025-001' });
}
