import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { sessionKey, verifyToken } from "@/lib/jwt";

export async function POST() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const payload = await verifyToken(token);
  if (payload) {
    const tokenHash = sessionKey(token);
    try {
      await prisma.revokedSession.upsert({
        where: { tokenHash },
        create: { tokenHash, expiresAt: new Date(payload.exp * 1000) },
        update: {},
      });
    } catch {
      return NextResponse.json({ error: "خروج انجام نشد. دوباره تلاش کنید." }, { status: 503 });
    }
  }
  cookieStore.set("token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return NextResponse.json({ success: true, message: "خروج موفقیت‌آمیز" });
}
