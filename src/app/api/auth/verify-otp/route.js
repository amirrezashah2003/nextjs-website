import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import jwt from 'jsonwebtoken';

export async function POST(request) {
  try {
    const { phone, code } = await request.json();

    if (!phone || !code) {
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
    if (new Date() > new Date(otpRecord.expiresAt)) {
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
    if (otpRecord.code !== code) {
      // ❌ کد اشتباه است، attempts را افزایش می‌دهیم
      await prisma.otp.update({
        where: { phone },
        data: { 
          attempts: otpRecord.attempts + 1,
          lastAttemptAt: new Date()
        }
      });

      const remainingAttempts = 5 - (otpRecord.attempts + 1);
      return NextResponse.json(
        { 
          error: `کد تایید اشتباه است. ${remainingAttempts} تلاش باقی مانده.` 
        },
        { status: 400 }
      );
    }

    // ✅ کد درست است؛ حالا بررسی می‌کنیم آیا کاربر در جدول User وجود دارد یا خیر
    let user = await prisma.user.findUnique({ where: { phone } });

    if (!user) {
      // اگر کاربر جدید بود، ثبت‌نامش می‌کنیم
      user = await prisma.user.create({ data: { phone } });
    }

    // پاک کردن کد OTP استفاده‌شده
    await prisma.otp.delete({ where: { phone } });

    // ✅ ساخت JWT Token
    const token = jwt.sign(
      { userId: user.id, phone: user.phone }, 
      process.env.JWT_SECRET || (() => {
        throw new Error("JWT_SECRET is not defined");
      })(),
      { expiresIn: '7d' }
    );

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
    console.error('Error verifying OTP:', error);
    return NextResponse.json(
      { error: 'خطایی در سرور رخ داده است.' },
      { status: 500 }
    );
  }
}
