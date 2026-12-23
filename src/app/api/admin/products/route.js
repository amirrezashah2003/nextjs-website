import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

async function verifyAdmin() {
  return getAdminSession();
}

// GET: دریافت لیست محصولات برای ادمین
export async function GET() {
  if (!(await verifyAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  }

  try {
    const products = await prisma.product.findMany({ orderBy: { id: "desc" } });
    
    // تبدیل BigInt به String برای جلوگیری از خطای سریالایز در Next.js
    const serialized = JSON.parse(
      JSON.stringify(products, (k, v) => (typeof v === "bigint" ? v.toString() : v))
    );

    return NextResponse.json({ success: true, products: serialized });
  } catch (error) {
    console.error("GET ADMIN PRODUCTS ERROR:", error);
    return NextResponse.json({ error: "خطا در دریافت محصولات" }, { status: 500 });
  }
}

// POST: افزودن محصول جدید
export async function POST(request) {
  if (!(await verifyAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { category, brand, model, name, price, info, img, specs } = body;
    if (![category, brand, model, name, info, img].every((value) => typeof value === "string") || !/^\d+$/.test(String(price))) {
      return NextResponse.json({ error: "اطلاعات محصول معتبر نیست." }, { status: 400 });
    }

    const newProduct = await prisma.product.create({
      data: {
        category,
        brand,
        model,
        name,
        price: BigInt(price || 0),
        info,
        img,
        specs: specs ?? undefined,
      },
    });

    const serialized = JSON.parse(
      JSON.stringify(newProduct, (k, v) => (typeof v === "bigint" ? v.toString() : v))
    );

    return NextResponse.json({ success: true, message: "محصول با موفقیت ایجاد شد.", product: serialized });
  } catch (error) {
    console.error("CREATE PRODUCT ERROR:", error);
    return NextResponse.json({ error: "خطا در ایجاد محصول" }, { status: 500 });
  }
}

// PUT: ویرایش محصول
export async function PUT(request) {
  if (!(await verifyAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const { id, category, brand, model, name, price, info, img } = body;

    if (!id) {
      return NextResponse.json({ error: "شناسه محصول الزامی است." }, { status: 400 });
    }
    if (price !== undefined && !/^\d+$/.test(String(price))) {
      return NextResponse.json({ error: "قیمت معتبر نیست." }, { status: 400 });
    }

    const updatedProduct = await prisma.product.update({
      where: { id: Number(id) },
      data: {
        category,
        brand,
        model,
        name,
        price: price !== undefined ? BigInt(price) : undefined,
        info,
        img,
      },
    });

    const serialized = JSON.parse(
      JSON.stringify(updatedProduct, (k, v) => (typeof v === "bigint" ? v.toString() : v))
    );

    return NextResponse.json({ success: true, message: "محصول با موفقیت بروزرسانی شد.", product: serialized });
  } catch (error) {
    console.error("UPDATE PRODUCT ERROR:", error);
    return NextResponse.json({ error: "خطا در ویرایش محصول" }, { status: 500 });
  }
}

// DELETE: حذف محصول
export async function DELETE(request) {
  if (!(await verifyAdmin())) {
    return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));

    if (!Number.isInteger(id) || id < 1) {
      return NextResponse.json({ error: "شناسه محصول الزامی است." }, { status: 400 });
    }

    const deleted = await prisma.product.deleteMany({
      where: { id, orderItems: { none: {} } },
    });
    if (!deleted.count) {
      return NextResponse.json({ error: "محصول پیدا نشد یا در سفارش ثبت شده است." }, { status: 409 });
    }

    return NextResponse.json({ success: true, message: "محصول با موفقیت حذف شد." });
  } catch (error) {
    if (error.code === "P2003" || error.message?.includes("OrderItem_productId_fkey")) {
      return NextResponse.json({ error: "این محصول در سفارش ثبت شده و قابل حذف نیست." }, { status: 409 });
    }
    console.error("DELETE PRODUCT ERROR:", error);
    return NextResponse.json({ error: "خطا در حذف محصول" }, { status: 500 });
  }
}
