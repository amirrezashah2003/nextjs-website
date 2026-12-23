import { jwtVerify } from "jose";
import { createHash } from "node:crypto";

export function sessionKey(token) {
  return createHash("sha256").update(token.split(".", 2).join(".")).digest("hex");
}

export async function verifyToken(token) {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32 || !token) return null;
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret), {
      algorithms: ["HS256"],
      requiredClaims: ["exp", "phone"],
    });
    return payload;
  } catch {
    return null;
  }
}
