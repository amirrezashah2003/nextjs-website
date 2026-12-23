import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

// ثبت آدرس جدید
export async function POST(request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "لطفاً ابتدا وارد حساب کاربری خود شوید." }, { status: 401 });
    }

    const userId = session.userId;
    const body = await request.json();
    const { title, city, street, postalCode, receiverName, receiverPhone } = body;

    if (typeof city !== "string" || !city.trim() || city.length > 100 || typeof street !== "string" || !street.trim() || street.length > 500) {
      return NextResponse.json({ error: "شهر و خیابان الزامی هستند." }, { status: 400 });
    }
    if (postalCode && (typeof postalCode !== "string" || !/^\d{10}$/.test(postalCode))) {
      return NextResponse.json({ error: "کد پستی معتبر نیست." }, { status: 400 });
    }
    if (receiverPhone && (typeof receiverPhone !== "string" || !/^09\d{9}$/.test(receiverPhone))) {
      return NextResponse.json({ error: "شماره تماس گیرنده معتبر نیست." }, { status: 400 });
    }

    const newAddress = await prisma.address.create({
      data: {
        userId,
        title: title || "منزل",
        city,
        street,
        postalCode: postalCode || null,
        receiverName: receiverName || null,
        receiverPhone: receiverPhone || null,
      },
    });

    return NextResponse.json({ success: true, message: "آدرس با موفقیت ثبت شد.", address: newAddress });
  } catch (error) {
    console.error("ADD ADDRESS ERROR:", error);
    return NextResponse.json({ error: "خطا در ثبت آدرس." }, { status: 500 });
  }
}
