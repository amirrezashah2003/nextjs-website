import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { SignJWT } from 'jose';
import { randomUUID, timingSafeEqual } from 'node:crypto';
import { otpDigest } from '@/lib/otp';

export async function POST(request) {
  try {
    const { phone, code } = (await request.json().catch(() => null)) ?? {};

    if (typeof phone !== 'string' || !/^09\d{9}$/.test(phone) || typeof code !== 'string' || !/^\d{4,6}$/.test(code)) {
      return NextResponse.json(
        { error: 'شماره موبایل و کد تایید الزامی هستند.' },
        { status: 400 }
      );
    }

    // پیدا کردن کد ذخیره‌شده در دیتابیس
    const otpRecord = await prisma.otp.findUnique({ where: { phone } });

    if (!otpRecord) {
      return NextResponse.json(
        { error: 'کد تایید یافت نشد. ابتدا درخواست کد کنید.' },
        { status: 400 }
      );
    }

    // بررسی انقضای کد
    const now = new Date();
    if (now > new Date(otpRecord.expiresAt)) {
      return NextResponse.json(
        { error: 'کد تایید منقضی شده است. لطفاً دوباره تلاش کنید.' },
        { status: 400 }
      );
    }

    // 🚫 بررسی تعداد تلاش‌ها
    if (otpRecord.attempts >= 5) {
      return NextResponse.json(
        { error: 'تعداد تلاش‌های شما به حد مجاز رسیده است. لطفاً کد جدید درخواست دهید.' },
        { status: 429 }
      );
    }

    // بررسی صحت کد
    const secretValue = process.env.JWT_SECRET;
    if (!secretValue || secretValue.length < 32) {
      return NextResponse.json({ error: 'ورود موقتاً در دسترس نیست.' }, { status: 503 });
    }
    const digest = otpDigest(phone, code, secretValue);
    const stored = Buffer.from(otpRecord.code);
    if (stored.length !== digest.length || !timingSafeEqual(stored, Buffer.from(digest))) {
      // ❌ کد اشتباه است، attempts را افزایش می‌دهیم
      await prisma.otp.updateMany({
        where: { phone, code: otpRecord.code, attempts: { lt: 5 }, expiresAt: { gt: now } },
        data: { attempts: { increment: 1 }, lastAttemptAt: now },
      });

      const remainingAttempts = 5 - (otpRecord.attempts + 1);
      return NextResponse.json(
        { 
          error: `کد تایید اشتباه است. ${remainingAttempts} تلاش باقی مانده.` 
        },
        { status: 400 }
      );
    }

    let user;
    const consumedOtp = await prisma.$transaction(async (tx) => {
      const consumed = await tx.otp.deleteMany({
        where: { phone, code: digest, expiresAt: { gt: new Date() }, attempts: { lt: 5 } },
      });
      if (consumed.count !== 1) return false;
      user = await tx.user.upsert({ where: { phone }, update: {}, create: { phone } });
      return true;
    });
    if (!consumedOtp) {
      return NextResponse.json({ error: 'کد تایید منقضی یا قبلاً استفاده شده است.' }, { status: 400 });
    }

    const token = await new SignJWT({ userId: user.id, phone: user.phone })
      .setProtectedHeader({ alg: 'HS256' })
      .setJti(randomUUID())
      .setIssuedAt()
      .setExpirationTime('7d')
      .sign(new TextEncoder().encode(secretValue));

    const response = NextResponse.json(
      { 
        message: 'ورود با موفقیت انجام شد.',
        user: {
          id: user.id,
          phone: user.phone,
          name: user.name,
        }
      },
      { status: 200 }
    );

    response.cookies.set({
      name: 'token',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax', // 🔒 امنیت بیشتر
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // ۷ روز
    });

    return response;

  } catch (error) {
    console.error('Error verifying OTP:', error.name);
    return NextResponse.json(
      { error: 'خطایی در سرور رخ داده است.' },
      { status: 500 }
    );
  }
}
