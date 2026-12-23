import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { addCartItem, readCart } from "@/lib/cart";
import { getSession } from "@/lib/auth";

// تابع کمکی برای سریالایز کردن BigInt
function serialize(data) {
  return JSON.parse(
    JSON.stringify(data, (key, value) =>
      typeof value === "bigint" ? value.toString() : value
    )
  );
}

// GET: دریافت سبد خرید یک کاربر
export async function GET(request, { params }) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "لطفاً وارد حساب شوید." }, { status: 401 });
    const { id } = await params;
    const userId = Number(id);
    if (userId !== session.userId) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });

    const cart = await readCart(userId);
    if (!cart) {
      return NextResponse.json({ items: [], userId }, { status: 200 });
    }

    return NextResponse.json(serialize(cart), { status: 200 });
  } catch (error) {
    console.error("GET Cart Error:", error);
    return NextResponse.json(
      { error: "خطا در دریافت سبد خرید" },
      { status: 500 }
    );
  }
}

// POST: افزودن محصول به سبد خرید
export async function POST(request, { params }) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "لطفاً وارد حساب شوید." }, { status: 401 });
    const { id } = await params;
    const userId = Number(id);
    if (userId !== session.userId) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });

    if (!Number.isInteger(userId) || userId <= 0) {
      return NextResponse.json(
        { error: "شناسه کاربر معتبر نیست" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const productId = Number(body.productId);
    const quantity = Number(body.quantity ?? 1);

    if (!Number.isInteger(productId) || productId <= 0) {
      return NextResponse.json(
        { error: "شناسه محصول معتبر نیست" },
        { status: 400 }
      );
    }

    if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 99) {
      return NextResponse.json(
        { error: "تعداد باید عدد صحیح بزرگ‌تر از صفر باشد" },
        { status: 400 }
      );
    }

    const cart = await prisma.cart.upsert({
      where: { userId }, update: {}, create: { userId },
    });
    const result = await addCartItem(prisma, cart.id, productId, quantity);
    if (result === "missing") {
      return NextResponse.json({ error: "محصول پیدا نشد" }, { status: 404 });
    }
    if (result === "limit") {
      return NextResponse.json({ error: "حداکثر تعداد هر محصول ۹۹ عدد است." }, { status: 400 });
    }
    return NextResponse.json(serialize(await readCart(userId)));
  } catch (error) {
    console.error("POST Cart Error:", error);
    return NextResponse.json(
      { error: "خطا در افزودن محصول به سبد خرید" },
      { status: 500 }
    );
  }
}

// PUT: آپدیت تعداد یک آیتم از سبد خرید
export async function PUT(request, { params }) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "لطفاً وارد حساب شوید." }, { status: 401 });
    const { id } = await params;
    const itemId = Number(id); // در PUT و DELETE این id همان itemId است

    if (!Number.isInteger(itemId) || itemId <= 0) {
      return NextResponse.json(
        { error: "شناسه آیتم نامعتبر است" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const quantity = Number(body.quantity);

    if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 99) {
      return NextResponse.json(
        { error: "تعداد باید عدد صحیح و حداقل ۱ باشد" },
        { status: 400 }
      );
    }

    const ownedItem = await prisma.cartItem.findUnique({ where: { id: itemId }, include: { cart: { select: { userId: true } } } });
    if (!ownedItem || ownedItem.cart.userId !== session.userId) return NextResponse.json({ error: "آیتم سبد پیدا نشد." }, { status: 404 });
    const updatedItem = await prisma.cartItem.update({
      where: { id: ownedItem.id },
      data: { quantity },
      include: {
        product: true,
      },
    });

    return NextResponse.json(serialize({ ...updatedItem, price: updatedItem.product.price }), { status: 200 });
  } catch (error) {
    console.error("PUT CartItem Error:", error);
    return NextResponse.json(
      { error: "خطا در ویرایش تعداد آیتم" },
      { status: 500 }
    );
  }
}

// DELETE: حذف یک آیتم از سبد خرید
export async function DELETE(request, { params }) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "لطفاً وارد حساب شوید." }, { status: 401 });
    const { id } = await params;
    const itemId = Number(id);

    if (!Number.isInteger(itemId) || itemId <= 0) {
      return NextResponse.json(
        { error: "شناسه آیتم نامعتبر است" },
        { status: 400 }
      );
    }

    const ownedItem = await prisma.cartItem.findUnique({ where: { id: itemId }, include: { cart: { select: { userId: true } } } });
    if (!ownedItem || ownedItem.cart.userId !== session.userId) return NextResponse.json({ error: "آیتم سبد پیدا نشد." }, { status: 404 });
    await prisma.cartItem.delete({ where: { id: itemId } });

    return NextResponse.json(
      { message: "آیتم با موفقیت حذف شد", id: itemId },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE CartItem Error:", error);
    return NextResponse.json(
      { error: "خطا در حذف آیتم سبد خرید" },
      { status: 500 }
    );
  }
}
