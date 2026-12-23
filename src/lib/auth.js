import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { sessionKey, verifyToken } from "@/lib/jwt";

export async function getSession(token) {
  try {
    token ??= (await cookies()).get("token")?.value;
    if (!token) return null;

    const payload = await verifyToken(token);
    if (!payload) return null;
    const userId = Number(payload.userId ?? payload.id);
    if (!Number.isInteger(userId) || userId < 1) return null;

    const [user, revoked] = await Promise.all([
      prisma.user.findUnique({ where: { id: userId }, select: { id: true, phone: true, name: true } }),
      prisma.revokedSession.findUnique({ where: { tokenHash: sessionKey(token) } }),
    ]);
    if (revoked || !user || user.phone !== payload.phone) return null;
    return { user, userId, isAdmin: !!process.env.ADMIN_PHONE && user.phone === process.env.ADMIN_PHONE };
  } catch {
    return null;
  }
}

export async function getAdminSession(token) {
  const session = await getSession(token);
  return session?.isAdmin ? session : null;
}
