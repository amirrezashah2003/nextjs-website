import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { addCartItem } from "@/lib/cart";
import { getSession } from "@/lib/auth";

export async function POST(request) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "کاربر احراز هویت نشده است." }, { status: 401 });
    const { items } = (await request.json().catch(() => null)) ?? {};
    if (!Array.isArray(items) || items.length > 100) return NextResponse.json({ error: "فهرست سبد معتبر نیست." }, { status: 400 });
    const numericUserId = session.userId;

    // ۲. یافتن یا ساختن سبد خرید کاربر
    const userCart = await prisma.cart.upsert({
      where: { userId: numericUserId },
      update: {},
      create: { userId: numericUserId },
    });

    // اگر سبد مهمان خالی بود، فقط سبد فعلی رو برگردون
    if (items.length === 0) {
      return NextResponse.json({ success: true, message: "سبد مهمان خالی بود." });
    }

    const skipped = await prisma.$transaction(async (tx) => {
      const rejected = [];
      for (const [index, item] of items.entries()) {
        const productId = Number(item?.productId ?? item?.id);
        const quantity = Number(item?.quantity ?? 1);
        if (!Number.isInteger(productId) || productId < 1 || productId > 2147483647 ||
            !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
          rejected.push(index);
          continue;
        }
        const result = await addCartItem(tx, userCart.id, productId, quantity);
        if (result !== "added") rejected.push(index);
      }
      return rejected;
    });

    return NextResponse.json({
      success: true,
      skipped,
      message: "سبد خرید با موفقیت ادغام شد.",
    });

  } catch (error) {
    console.error("Merge API Error:", error);
    return NextResponse.json(
      { error: "خطا در ادغام سبد خرید" },
      { status: 500 }
    );
  }
}
