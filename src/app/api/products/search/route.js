import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = (searchParams.get("q") || "").trim();
    const requestedLimit = Number.parseInt(searchParams.get("limit") || "6", 10);
    const limit = Number.isFinite(requestedLimit)
      ? Math.min(Math.max(requestedLimit, 1), 20)
      : 6;

    if (!query || query.length < 2) {
      return NextResponse.json({ products: [], suggestions: [] }, { status: 200 });
    }

    // ۱. جستجوی محصولات
    const products = await prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { brand: { contains: query, mode: "insensitive" } },
          { model: { contains: query, mode: "insensitive" } },
          { category: { contains: query, mode: "insensitive" } },
          { info: { contains: query, mode: "insensitive" } },
        ],
      },
      take: limit,
      select: { id: true, name: true, price: true, img: true, category: true, brand: true },
    });

    // ۲. استخراج پیشنهادهای دسته‌بندی و برند مرتبط (برای جستجوهای ترکیبی مثل «ایس» یا «کنس»)
    const matchedProductsForSuggestions = await prisma.product.findMany({
      where: {
        OR: [
          { brand: { contains: query, mode: "insensitive" } },
          { category: { contains: query, mode: "insensitive" } },
          { name: { contains: query, mode: "insensitive" } }
        ],
      },
      select: { category: true, brand: true },
      take: 10,
    });

    // ساخت لیست یکتای پیشنهادها با لینک محصولات به شکل /products?category=...&brand=...
    const suggestionsMap = new Map();

    matchedProductsForSuggestions.forEach((p) => {
      if (p.category) {
        // پیشنهاد دسته‌بندی خالی
        const catKey = `cat-${p.category}`;
        if (!suggestionsMap.has(catKey)) {
          suggestionsMap.set(catKey, {
            label: `دسته‌بندی ${p.category}`,
            href: `/products?category=${encodeURIComponent(p.category)}`,
            type: "category",
          });
        }

        // پیشنهاد ترکیبی دسته و برند (مثل لپ‌تاپ‌های ایسوس)
        if (p.brand) {
          const comboKey = `combo-${p.category}-${p.brand}`;
          if (!suggestionsMap.has(comboKey)) {
            suggestionsMap.set(comboKey, {
              label: `${p.category} ${p.brand}`,
              href: `/products?category=${encodeURIComponent(p.category)}&brand=${encodeURIComponent(p.brand)}`,
              type: "brand",
            });
          }
        }
      } 
    });

    const suggestions = Array.from(suggestionsMap.values()).slice(0, 4);

    const formattedProducts = products.map((product) => ({
      ...product,
      price: product.price ? product.price.toString() : "0",
    }));

    return NextResponse.json(
      { products: formattedProducts, suggestions },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in /api/products/search:", error);
    return NextResponse.json({ error: "خطایی در سرور رخ داد" }, { status: 500 });
  }
}
