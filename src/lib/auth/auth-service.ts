import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { connectToDatabase } from '@/lib/db/connection';
import { User, Workspace, WorkspaceMember, IUser, WorkspaceRole } from '@/lib/db/models';

const JWT_SECRET = process.env.AUTH_SECRET || 'creatorflow_super_secret_jwt_key_2026';
const TOKEN_NAME = 'creatorflow_session';

export interface AuthSession {
  user: {
    id: string;
    email: string;
    name: string;
    role: 'USER' | 'ADMIN';
    defaultWorkspaceId?: string;
  };
}

export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}

export function generateSessionToken(payload: { userId: string; email: string }): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifySessionToken(token: string): { userId: string; email: string } | null {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: string; email: string };
  } catch {
    return null;
  }
}

// Get authenticated user from cookie session
export async function getAuthSession(): Promise<AuthSession | null> {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(TOKEN_NAME)?.value;
    if (!token) return null;

    const decoded = verifySessionToken(token);
    if (!decoded) return null;

    await connectToDatabase();
    const user = await User.findById(decoded.userId).lean();
    if (!user) return null;

    return {
      user: {
        id: (user._id as any).toString(),
        email: user.email,
        name: user.name,
        role: user.role,
        defaultWorkspaceId: user.defaultWorkspaceId ? (user.defaultWorkspaceId as any).toString() : undefined,
      }
    };
  } catch {
    return null;
  }
}

// Require authenticated user session or throw/return 401
export async function requireAuth(): Promise<AuthSession> {
  const session = await getAuthSession();
  if (!session) {
    throw new Error('UNAUTHORIZED: Authentication required');
  }
  return session;
}
