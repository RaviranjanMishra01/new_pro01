import { NextResponse } from 'next/server';
import { getAuthSession } from '@/lib/auth/auth-service';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getAuthSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 200 });
  }

  return NextResponse.json({
    authenticated: true,
    user: session.user
  }, { status: 200 });
}
