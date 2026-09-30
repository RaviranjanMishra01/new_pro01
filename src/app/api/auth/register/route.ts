import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/connection';
import { User, Workspace, WorkspaceMember } from '@/lib/db/models';
import { hashPassword, generateSessionToken } from '@/lib/auth/auth-service';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const RegisterSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, password } = RegisterSchema.parse(body);

    await connectToDatabase();

    const existingUser = await User.findOne({ email }).lean();
    if (existingUser) {
      return NextResponse.json({ success: false, error: { code: 'USER_EXISTS', message: 'User with this email already exists' } }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);
    const user = await User.create({
      name,
      email,
      passwordHash,
      role: 'USER',
    });

    // Create default workspace for user
    const slug = `${name.toLowerCase().replace(/[^a-z0-9]/g, '')}-${Date.now().toString(36)}`;
    const workspace = await Workspace.create({
      name: `${name}'s Workspace`,
      slug,
      ownerId: user._id,
      plan: 'FREE',
    });

    await WorkspaceMember.create({
      workspaceId: workspace._id,
      userId: user._id,
      role: 'OWNER',
    });

    user.defaultWorkspaceId = workspace._id as any;
    await user.save();

    const token = generateSessionToken({ userId: (user._id as any).toString(), email: user.email });

    const response = NextResponse.json({
      success: true,
      user: { id: user._id, name: user.name, email: user.email, defaultWorkspaceId: workspace._id },
    }, { status: 201 });

    response.cookies.set('creatorflow_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    return response;
  } catch (err: any) {
    return NextResponse.json({ success: false, error: { code: 'BAD_REQUEST', message: err.message } }, { status: 400 });
  }
}
