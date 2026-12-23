import { Suspense } from "react";
import ProductCard from "@/components/ProductCard/ProductCard";
import ProductCardSkeleton from "@/components/ProductCard/ProductCardSkeleton";
import Pagination from "@/components/pagination/pagination";
import { prisma } from "@/lib/prisma";
import FilterSidebar from "@/components/FilterSideBar/FilterSideBar";
import SortBar from "@/components/SortBar/SortBar";

const LIMIT = 16;

export const dynamic = "force-dynamic";

export default async function ProductsPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const page = Number(resolvedSearchParams?.page) || 1;
  const validPage = page < 1 || isNaN(page) ? 1 : page;

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-8">
      {/* ۱. هدر شیشه‌ای بالای صفحه */}
      <div className="relative mb-6 overflow-hidden rounded-2xl p-6 backdrop-blur-xl bg-white/35 in-[.dark]:bg-[#100b20]/45 border border-white/60 in-[.dark]:border-white/10 shadow-[0_8px_28px_rgba(70,45,120,0.08),inset_0_1px_0_rgba(255,255,255,0.75)] in-[.dark]:shadow-[0_10px_30px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.12)]">
        <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 in-[.dark]:text-gray-100">
              فروشگاه محصولات دیجیتال
            </h1>
            <p className="text-xs text-gray-600 in-[.dark]:text-gray-400 mt-1.5">
              مشاهده، مقایسه تخصصی مشخصات و خرید با بهترین قیمت
            </p>
          </div>

          {/* نشانگر دسته انتخابی جاری در صورت وجود */}
          {resolvedSearchParams?.category && (
            <div className="self-start md:self-auto px-3 py-1.5 rounded-xl bg-violet-600/10 in-[.dark]:bg-violet-400/15 border border-violet-500/30 text-violet-700 in-[.dark]:text-violet-300 text-xs font-semibold">
              دسته‌بندی فعال: {resolvedSearchParams.category}
            </div>
          )}
        </div>
      </div>

      {/* ۲. چیدمان دو ستونه: گرید ۵ ستونه (۱ ستون سایدبار فیلتر + ۴ ستون لیست کالاها) */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* ستون سایدبار فیلترها (چسبان در دسکتاپ و محدود به بالای صفحه) */}
        <aside className="lg:col-span-1 lg:sticky lg:top-24 self-start">
          <FilterSidebar />
        </aside>

        {/* ۴ ستون محتوا و گرید محصولات */}
        <main className="lg:col-span-4 space-y-5">
          {/* نوار مرتب‌سازی سریع */}
          <SortBar activeSort={resolvedSearchParams?.sort || "newest"} />

          {/* گرید محصولات همراه با Suspense برای حالت انتقال */}
          <Suspense
            key={JSON.stringify(resolvedSearchParams)}
            fallback={<ProductCardSkeleton count={LIMIT} />}
          >
            <ProductList
              pageNumber={validPage}
              searchParams={resolvedSearchParams}
            />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

async function ProductList({ pageNumber, searchParams }) {
  const { products, totalPages, totalProducts } = await getFilteredProducts(
    pageNumber,
    searchParams
  );

  if (products.length === 0) {
    return (
      <div className="relative flex flex-col items-center justify-center py-20 px-4 rounded-2xl backdrop-blur-xl bg-white/35 in-[.dark]:bg-[#100b20]/45 border border-white/60 in-[.dark]:border-white/10 text-center shadow-[0_8px_28px_rgba(70,45,120,0.08)] in-[.dark]:shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
        <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />
        <div className="w-14 h-14 rounded-2xl bg-violet-500/10 text-violet-500 flex items-center justify-center mb-3">
          🔍
        </div>
        <p className="text-base font-bold text-gray-800 in-[.dark]:text-gray-200">
          محصولی با فیلترهای انتخابی پیدا نشد!
        </p>
        <p className="text-xs text-gray-500 in-[.dark]:text-gray-400 mt-2 max-w-sm leading-relaxed">
          می‌توانید فیلترهای سخت‌افزاری یا برند را بازنشانی کنید تا گزینه‌های بیشتری نمایش داده شوند.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between px-1 text-xs text-gray-600 in-[.dark]:text-gray-400">
        <span>
          نمایش نتایج:{" "}
          <strong className="text-violet-600 in-[.dark]:text-violet-300 font-bold">
            {totalProducts}
          </strong>{" "}
          کالا
        </span>
        <span>
          صفحه {pageNumber} از {totalPages}
        </span>
      </div>

      {/* گرید کالاها: نمایش ۴ تایی در دسکتاپ و لپتاپ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4 md:gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* پیجینیشن */}
      {totalPages > 1 && (
        <div className="mt-10 flex justify-center">
          <Pagination totalPages={totalPages} currentPage={pageNumber} />
        </div>
      )}
    </>
  );
}

async function getFilteredProducts(pageNumber, filters = {}) {
  try {
    const whereClause = {};

    // ۱. دسته‌بندی اصلی
    if (filters.category) {
      whereClause.category = { equals: filters.category, mode: "insensitive" };
    }

    // ۲. برند (تک یا چند انتخابی)
    if (filters.brand) {
      const brands = filters.brand.split(",").map((b) => b.trim()).filter(Boolean);
      if (brands.length === 1) {
        whereClause.brand = { equals: brands[0], mode: "insensitive" };
      } else if (brands.length > 1) {
        whereClause.brand = { in: brands, mode: "insensitive" };
      }
    }

    // ۳. مدل
    if (filters.model) {
      whereClause.model = {
        equals: filters.model,
        mode: "insensitive",
      };
    }

    // ۴. بازه قیمت
    if (filters.minPrice || filters.maxPrice) {
      whereClause.price = {};
      if (filters.minPrice) whereClause.price.gte = BigInt(filters.minPrice);
      if (filters.maxPrice) whereClause.price.lte = BigInt(filters.maxPrice);
    }

    // ۵. فیلترهای سخت‌افزاری داخل فیلد info (همگی چند گزینه‌ای با رابطه OR در هر دسته و AND بین دسته‌ها)
    const infoConditions = [];

    // رم: چند گزینه‌ای
    if (filters.ram) {
      const ramList = filters.ram.toString().split(",").map((s) => s.trim()).filter(Boolean);
      const ramOrConditions = ramList.map((r) => {
        const ramValue = r.toUpperCase().includes("GB")
          ? r.toUpperCase()
          : `${r}GB`;
        return {
          info: {
            contains: `-${ramValue}-`,
            mode: "insensitive",
          },
        };
      });

      if (ramOrConditions.length === 1) {
        infoConditions.push(ramOrConditions[0]);
      } else if (ramOrConditions.length > 1) {
        infoConditions.push({ OR: ramOrConditions });
      }
    }

    // کارت گرافیک: چند گزینه‌ای
    if (filters.gpu) {
      const gpuList = filters.gpu.toString().split(",").map((s) => s.trim()).filter(Boolean);
      const gpuOrConditions = gpuList.map((gpu) => ({
        info: {
          contains: gpu,
          mode: "insensitive",
        },
      }));

      if (gpuOrConditions.length === 1) {
        infoConditions.push(gpuOrConditions[0]);
      } else if (gpuOrConditions.length > 1) {
        infoConditions.push({ OR: gpuOrConditions });
      }
    }

    // پردازنده (CPU): چند گزینه‌ای
    if (filters.cpu) {
      const cpuList = filters.cpu.toString().split(",").map((s) => s.trim()).filter(Boolean);
      const cpuOrConditions = cpuList.map((cpu) => ({
        info: {
          contains: cpu,
          mode: "insensitive",
        },
      }));

      if (cpuOrConditions.length === 1) {
        infoConditions.push(cpuOrConditions[0]);
      } else if (cpuOrConditions.length > 1) {
        infoConditions.push({ OR: cpuOrConditions });
      }
    }

    // اعمال شروط سخت‌افزاری با AND
    if (infoConditions.length > 0) {
      whereClause.AND = [
        ...(whereClause.AND || []),
        ...infoConditions,
      ];
    }

    // مرتب‌سازی
    let orderBy = { id: "desc" };
    if (filters.sort === "cheapest") orderBy = { price: "asc" };
    if (filters.sort === "expensive") orderBy = { price: "desc" };
    if (filters.sort === "oldest") orderBy = { id: "asc" };

    const skip = (pageNumber - 1) * LIMIT;

    const [rawProducts, totalProducts] = await Promise.all([
      prisma.product.findMany({
        where: whereClause,
        skip,
        take: LIMIT,
        orderBy,
      }),
      prisma.product.count({ where: whereClause }),
    ]);

    const products = rawProducts.map((product) => ({
      ...product,
      price: product.price ? product.price.toString() : "0",
    }));

    const totalPages = Math.ceil(totalProducts / LIMIT) || 1;

    return { products, totalPages, totalProducts };
  } catch (error) {
    console.error("Products SSR Filter Error:", error);
    return { products: [], totalPages: 1, totalProducts: 0 };
  }
}
