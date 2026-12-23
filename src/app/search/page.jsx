import { Suspense } from "react";
import Link from "next/link";
import { FaMagnifyingGlass } from "react-icons/fa6";
import ProductCard from "@/components/ProductCard/ProductCard";
import ProductCardSkeleton from "@/components/ProductCard/ProductCardSkeleton";
import SortBar from "@/components/SortBar/SortBar";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getSearchResults(searchParams) {
  const resolvedParams = await searchParams;
  const query = typeof resolvedParams?.q === "string" ? resolvedParams.q.trim() : "";
  const sortParam = resolvedParams?.sort || "latest";

  if (!query) return { products: [], totalProducts: 0 };

  try {
    const where = {
      OR: [
        { name: { contains: query, mode: "insensitive" } },
        { info: { contains: query, mode: "insensitive" } },
        { category: { contains: query, mode: "insensitive" } },
        { brand: { contains: query, mode: "insensitive" } },
        { model: { contains: query, mode: "insensitive" } },
      ],
    };

    let orderBy = { id: "desc" };
    if (sortParam === "cheapest") orderBy = { price: "asc" };
    if (sortParam === "expensive") orderBy = { price: "desc" };
    if (sortParam === "latest") orderBy = { id: "desc" };

    const [rawProducts, totalProducts] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        take: 40,
      }),
      prisma.product.count({ where }),
    ]);

    const products = rawProducts.map((product) => ({
      ...product,
      price: product.price ? product.price.toString() : "0",
    }));

    return { products, totalProducts };
  } catch (error) {
    console.error("Search page DB error:", error);
    return null;
  }
}

async function SearchResultsContent({ searchParams }) {
  const resolvedParams = await searchParams;
  const query = typeof resolvedParams?.q === "string" ? resolvedParams.q.trim() : "";
  const currentSort = resolvedParams?.sort || "latest";

  const result = await getSearchResults(searchParams);
  const isError = result === null;
  const products = isError ? [] : result.products;
  const totalProducts = isError ? 0 : result.totalProducts;

  return (
    <div className="w-full space-y-6">
      {/* هدر شیشه‌ای نتایج */}
      <div className="relative overflow-hidden rounded-2xl p-6 backdrop-blur-xl bg-white/35 in-[.dark]:bg-[#100b20]/45 border border-white/60 in-[.dark]:border-white/10 shadow-[0_8px_28px_rgba(70,45,120,0.08),inset_0_1px_0_rgba(255,255,255,0.75)] in-[.dark]:shadow-[0_10px_30px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.12)]">
        <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 in-[.dark]:text-gray-100 flex items-center gap-2.5">
              <FaMagnifyingGlass className="text-violet-600 in-[.dark]:text-violet-400 text-lg" />
              نتایج جستجو برای: <span className="text-violet-600 in-[.dark]:text-violet-400">«{query || "..."}»</span>
            </h1>
            <p className="text-xs text-gray-600 in-[.dark]:text-gray-400 mt-1.5">
              {isError ? "خطایی در دریافت اطلاعات رخ داد" : `تعداد ${totalProducts} کالا پیدا شد`}
            </p>
          </div>
        </div>
      </div>

      {/* نوار مرتب‌سازی */}
      <SortBar activeSort={currentSort} />

      {/* نمایش خطا */}
      {isError && (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-8 text-center text-red-500 backdrop-blur-xl">
          <p className="font-medium">خطایی در بارگذاری نتایج رخ داده است. لطفاً مجدداً تلاش کنید.</p>
        </div>
      )}

      {/* حالت بدون نتیجه */}
      {!isError && totalProducts === 0 && (
        <div className="relative flex flex-col items-center justify-center py-20 px-4 rounded-2xl backdrop-blur-xl bg-white/35 in-[.dark]:bg-[#100b20]/45 border border-white/60 in-[.dark]:border-white/10 text-center shadow-[0_8px_28px_rgba(70,45,120,0.08)]">
          <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />
          <div className="w-16 h-16 rounded-2xl bg-violet-500/10 text-violet-500 flex items-center justify-center mb-4 text-2xl shadow-inner">
            <FaMagnifyingGlass />
          </div>
          <h2 className="text-lg font-bold text-gray-800 in-[.dark]:text-gray-200 mb-2">
            محصولی با این مشخصات یافت نشد!
          </h2>
          <p className="text-xs text-gray-500 in-[.dark]:text-gray-400 max-w-sm leading-relaxed">
            عبارت «{query}» با هیچ‌یک از محصولات همخوانی نداشت. لطفاً نام مدل یا دسته‌بندی دیگری را امتحان کنید.
          </p>
        </div>
      )}

      {/* شبکه نمایش محصولات */}
      {!isError && totalProducts > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage({ searchParams }) {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Suspense fallback={<ProductCardSkeleton count={12} />}>
        <SearchResultsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
