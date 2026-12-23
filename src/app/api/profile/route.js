import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

// 1. دریافت اطلاعات کامل پروفایل (اطلاعات حساب، سفارش‌ها، آدرس‌ها)
export async function GET(request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "لطفاً ابتدا وارد حساب کاربری خود شوید." }, { status: 401 });
    }

    const userId = session.userId;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        orders: {
          include: {
            items: {
              include: { product: true }
            }
          },
          orderBy: { createdAt: "desc" }
        },
        addresses: {
          orderBy: { createdAt: "desc" }
        }
      }
    });

    if (!user) {
      return NextResponse.json({ error: "کاربر یافت نشد." }, { status: 404 });
    }

    // تبدیل BigInt ها به String برای جلوگیری از خطای سریالایز در JSON
    const serializedUser = JSON.parse(
      JSON.stringify(user, (key, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return NextResponse.json({ success: true, user: serializedUser });
  } catch (error) {
    console.error("GET PROFILE ERROR:", error);
    return NextResponse.json({ error: "خطای سرور در دریافت اطلاعات پروفایل." }, { status: 500 });
  }
}

// 2. ویرایش اطلاعات حساب کاربری
export async function PUT(request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "لطفاً ابتدا وارد حساب کاربری خود شوید." }, { status: 401 });
    }

    const userId = session.userId;
    const body = await request.json();
    const { name, email, nationalId } = body;
    if (name !== undefined && name !== null && (typeof name !== "string" || name.length > 100)) {
      return NextResponse.json({ error: "نام معتبر نیست." }, { status: 400 });
    }
    if (email && (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
      return NextResponse.json({ error: "ایمیل معتبر نیست." }, { status: 400 });
    }
    if (nationalId && (typeof nationalId !== "string" || !/^\d{10}$/.test(nationalId))) {
      return NextResponse.json({ error: "کد ملی معتبر نیست." }, { status: 400 });
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name: name || null,
        email: email || null,
        nationalId: nationalId || null,
      }
    });

    return NextResponse.json({ success: true, message: "اطلاعات با موفقیت بروزرسانی شد.", user: updatedUser });
  } catch (error) {
    console.error("UPDATE PROFILE ERROR:", error);
    return NextResponse.json({ error: "خطا در بروزرسانی اطلاعات." }, { status: 500 });
  }
}
