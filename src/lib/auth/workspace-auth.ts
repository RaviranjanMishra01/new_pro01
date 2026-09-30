import { connectToDatabase } from '@/lib/db/connection';
import { WorkspaceMember, Workspace, WorkspaceRole } from '@/lib/db/models';
import { requireAuth, AuthSession } from './auth-service';

export interface WorkspaceAccessContext {
  session: AuthSession;
  workspaceId: string;
  role: WorkspaceRole;
}

const ROLE_RANK: Record<WorkspaceRole, number> = {
  OWNER: 4,
  ADMIN: 3,
  MEMBER: 2,
  VIEWER: 1,
};

// Requires that the user belongs to the specified workspace
export async function requireWorkspaceAccess(workspaceId: string): Promise<WorkspaceAccessContext> {
  const session = await requireAuth();
  await connectToDatabase();

  const member = await WorkspaceMember.findOne({
    workspaceId,
    userId: session.user.id,
  }).lean();

  if (!member) {
    throw new Error(`FORBIDDEN: User does not have access to workspace [${workspaceId}]`);
  }

  return {
    session,
    workspaceId,
    role: member.role,
  };
}

// Requires a minimum workspace role (OWNER > ADMIN > MEMBER > VIEWER)
export async function requireWorkspaceRole(workspaceId: string, minRole: WorkspaceRole): Promise<WorkspaceAccessContext> {
  const ctx = await requireWorkspaceAccess(workspaceId);

  const userRank = ROLE_RANK[ctx.role] || 0;
  const minRank = ROLE_RANK[minRole] || 0;

  if (userRank < minRank) {
    throw new Error(`FORBIDDEN: Requires minimum role [${minRole}] in workspace [${workspaceId}]`);
  }

  return ctx;
}
