import { NextResponse } from 'next/server';
import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';
import { otpDigest } from '@/lib/otp';
import { prisma } from '@/lib/prisma';

export async function POST(request) {
  try {
    const { phone } = (await request.json().catch(() => null)) ?? {};

    if (!phone || typeof phone !== 'string' || !/^09\d{9}$/.test(phone)) {
      return NextResponse.json(
        { error: 'شماره موبایل معتبر نیست.' },
        { status: 400 }
      );
    }

    const rateLimitSecret = process.env.JWT_SECRET;
    if (!rateLimitSecret || rateLimitSecret.length < 32) {
      console.error('JWT_SECRET must be configured with at least 32 characters.');
      return NextResponse.json({ error: 'سرویس ارسال پیامک موقتاً در دسترس نیست.' }, { status: 503 });
    }

    const apiUrl = process.env.MELIPAYAMAK_OTP_URL;
    if (!apiUrl?.startsWith('https://')) {
      return NextResponse.json({ error: 'سرویس ارسال پیامک تنظیم نشده است.' }, { status: 503 });
    }

    const forwardedIp = request.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim();
    const clientIp = process.env.TRUST_PROXY === 'true' && isIP(forwardedIp) ? forwardedIp : 'unknown';
    const ipHash = createHmac('sha256', rateLimitSecret).update(clientIp).digest('hex');
    const windowStart = new Date(Date.now() - 10 * 60 * 1000);
    const retryAfter = await prisma.$transaction(async (tx) => {
      const lockKey = `otp-ip:${ipHash}`;
      const lockRows = await tx.$queryRaw`
        SELECT pg_try_advisory_xact_lock(hashtextextended(${lockKey}, 0)) AS locked
      `;
      if (!lockRows[0]?.locked) return 1;
      const phoneKey = `otp-phone:${phone}`;
      const [phoneLock] = await tx.$queryRaw`
        SELECT pg_try_advisory_xact_lock(hashtextextended(${phoneKey}, 0)) AS locked
      `;
      if (!phoneLock?.locked) return 1;
      const recentCount = await tx.otpSendAttempt.count({
        where: { ipHash, createdAt: { gte: windowStart } },
      });
      if (recentCount >= 10) return 600;

      const now = new Date();
      const existing = await tx.otp.findUnique({ where: { phone } });
      if (existing) {
        const until = Math.max(existing.lastAttemptAt.getTime() + 120_000, existing.expiresAt.getTime());
        if (until > now.getTime()) return Math.ceil((until - now.getTime()) / 1000);
      }
      const reservation = { code: 'pending', expiresAt: now, lastAttemptAt: now };
      await tx.otp.upsert({ where: { phone }, create: { phone, ...reservation }, update: reservation });
      await tx.otpSendAttempt.create({ data: { ipHash, createdAt: now } });
      return 0;
    });

    if (retryAfter) {
      return NextResponse.json(
        { error: `لطفاً ${retryAfter} ثانیه دیگر صبر کنید.` },
        { status: 429, headers: { 'Retry-After': String(retryAfter) } }
      );
    }

    if (Math.random() < 0.01) {
      const retentionCutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
      await prisma.otpSendAttempt.deleteMany({ where: { createdAt: { lt: retentionCutoff } } });
      await prisma.revokedSession.deleteMany({ where: { expiresAt: { lt: new Date() } } });
    }

    const smsResponse = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ to: phone }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });

    const result = await smsResponse.json().catch(() => null);

    const otpCode = String(result?.code ?? '');
    if (!smsResponse.ok || !/^\d{4,6}$/.test(otpCode)) {
      return NextResponse.json(
        { error: 'ارسال پیامک با خطا مواجه شد. لطفاً دوباره تلاش کنید.' },
        { status: 502 }
      );
    }

    await prisma.otp.update({
      where: { phone },
      data: {
        code: otpDigest(phone, otpCode, rateLimitSecret),
        expiresAt: new Date(Date.now() + 120_000),
        attempts: 0,
        lastAttemptAt: new Date(),
      },
    });

    return NextResponse.json(
      { message: 'کد تایید با موفقیت ارسال شد.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error in send-otp route:', error.name);
    return NextResponse.json(
      { error: 'خطایی در سرور رخ داده است.' },
      { status: 500 }
    );
  }
}
