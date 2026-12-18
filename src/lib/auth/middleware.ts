import { NextRequest } from "next/server";
import { and, eq } from "drizzle-orm";
import { auth } from "@/lib/auth/config";
import { db } from "@/lib/db";
import { memberships } from "@/lib/db/schema";

export type WorkspaceRole = "owner" | "admin" | "editor" | "viewer";
export interface AuthUser { id: string; email: string; workspaceId: string; role: WorkspaceRole; }

export async function requireWorkspaceAuth(req: NextRequest, workspaceId: string): Promise<AuthUser | null> {
  if (!workspaceId) return null;
  const session = await auth.api.getSession({ headers: req.headers });
  if (!session?.user) return null;
  const [membership] = await db.select({ role: memberships.role }).from(memberships)
    .where(and(eq(memberships.userId, session.user.id), eq(memberships.workspaceId, workspaceId))).limit(1);
  if (!membership) return null;
  return { id: session.user.id, email: session.user.email, workspaceId, role: membership.role };
}

export async function requireAuth(req: NextRequest): Promise<AuthUser | null> {
  const workspaceId = req.headers.get("x-workspace-id") ?? req.nextUrl.searchParams.get("workspaceId");
  return workspaceId ? requireWorkspaceAuth(req, workspaceId) : null;
}

export function requireRole(requiredRole: WorkspaceRole) {
  return async (req: NextRequest) => {
    const user = await requireAuth(req);
    const hierarchy: Record<WorkspaceRole, number> = { owner: 4, admin: 3, editor: 2, viewer: 1 };
    return user && hierarchy[user.role] >= hierarchy[requiredRole] ? user : null;
  };
}
