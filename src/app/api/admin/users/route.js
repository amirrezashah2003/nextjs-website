import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

async function verifyAdmin() {
  return getAdminSession();
}

// GET: دریافت لیست تمام کاربران سایت
export async function GET() {
  const admin = await verifyAdmin();
  if (!admin) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  }

  try {
    const users = await prisma.user.findMany({
      select: {
        id: true, phone: true, name: true,
        _count: { select: { orders: true, addresses: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      users: users.map(user => ({ ...user, isAdmin: user.id === admin.userId })),
    });
  } catch (error) {
    console.error("GET ADMIN USERS ERROR:", error);
    return NextResponse.json({ error: "خطا در دریافت لیست کاربران" }, { status: 500 });
  }
}

// PUT: ویرایش اطلاعات کاربر (مثلا نام یا شماره تماس)
export async function PUT(request) {
  const admin = await verifyAdmin();
  if (!admin) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { id, phone, name } = body;

    if (!id) {
      return NextResponse.json({ error: "شناسه کاربر الزامی است." }, { status: 400 });
    }

    const targetId = Number(id);
    if (!Number.isInteger(targetId) || targetId < 1 || targetId === admin.userId) {
      return NextResponse.json({ error: "شناسه کاربر معتبر نیست یا حساب مدیر قابل ویرایش نیست." }, { status: 400 });
    }

    if (typeof phone !== "string" || !/^09\d{9}$/.test(phone) || (name != null && (typeof name !== "string" || name.length > 100))) {
      return NextResponse.json({ error: "نام یا شماره موبایل معتبر نیست." }, { status: 400 });
    }

    const updatedUser = await prisma.user.update({
      where: { id: targetId },
      data: {
        phone,
        name,
      },
      select: {
        id: true, phone: true, name: true,
        _count: { select: { orders: true, addresses: true } },
      },
    });

    return NextResponse.json({ success: true, message: "کاربر با موفقیت بروزرسانی شد.", user: updatedUser });
  } catch (error) {
    if (error.code === "P2002") {
      return NextResponse.json({ error: "این شماره موبایل قبلاً ثبت شده است." }, { status: 409 });
    }
    console.error("UPDATE USER ERROR:", error.code);
    return NextResponse.json({ error: "خطا در ویرایش کاربر" }, { status: 500 });
  }
}

// DELETE: حذف کاربر
export async function DELETE(request) {
  const admin = await verifyAdmin();
  if (!admin) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "شناسه کاربر الزامی است." }, { status: 400 });
    }

    const targetId = Number(id);

    if (!Number.isInteger(targetId) || targetId < 1) {
      return NextResponse.json({ error: "شناسه کاربر معتبر نیست." }, { status: 400 });
    }
    if (targetId === admin.userId) {
      return NextResponse.json({ error: "حذف حساب مدیر واردشده مجاز نیست." }, { status: 400 });
    }

    const deleted = await prisma.user.deleteMany({
      where: { id: targetId, orders: { none: {} } },
    });
    if (!deleted.count) {
      return NextResponse.json({ error: "کاربر پیدا نشد یا دارای سابقه سفارش است." }, { status: 409 });
    }

    return NextResponse.json({ success: true, message: "کاربر با موفقیت حذف شد." });
  } catch (error) {
    if (error.code === "P2003" || error.message?.includes("Order_userId_fkey")) {
      return NextResponse.json({ error: "کاربر دارای سابقه سفارش است و قابل حذف نیست." }, { status: 409 });
    }
    console.error("DELETE USER ERROR:", error);
    return NextResponse.json({ error: "خطا در حذف کاربر" }, { status: 500 });
  }
}
