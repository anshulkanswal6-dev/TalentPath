// NextAuth API route - stubbed for MVP demo mode
// Re-enable with real NextAuth configuration when authentication is needed

import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ message: 'Auth disabled for MVP demo' });
}

export async function POST() {
  return NextResponse.json({ message: 'Auth disabled for MVP demo' });
}
