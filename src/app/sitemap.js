// app/sitemap.js
import { prisma } from "@/lib/prisma";

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://amirreza2003.ir";

  // ۱. صفحات استاتیک اصلی و ارزشمند سایت
  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  try {
    // ۲. واکشی کلیه محصولات از پایگاه داده برای ساخت آدرس‌های /product/[id]
    const products = await prisma.product.findMany({
      select: {
        id: true,
        // اگر فیلد updatedAt در اسکیما دارید فچ می‌شود، در غیر این صورت تاریخ روز قرار می‌گیرد
      },
    });

    const productRoutes = products.map((product) => ({
      url: `${baseUrl}/product/${product.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

    return [...staticRoutes, ...productRoutes];
  } catch (error) {
    console.error("خطا در ساخت داینامیک سایت‌مپ:", error);
    // در صورت بروز هرگونه خطای موقت دیتابیس، صفحات استاتیک از دسترس خارج نمی‌شوند
    return staticRoutes;
  }
}
