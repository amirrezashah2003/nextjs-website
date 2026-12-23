import { createHmac } from "node:crypto";

export function otpDigest(phone, code, secret) {
  return createHmac("sha256", secret).update(`otp:v1:${phone}:${code}`).digest("hex");
}
