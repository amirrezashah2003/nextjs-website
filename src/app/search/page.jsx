// localhost:3000/search
// SSR
import { Suspense } from "react";
import Link from "next/link";
import { FaMagnifyingGlass } from "react-icons/fa6";
import ProductCard from "@/components/ProductCard/ProductCard";
import ProductCardSkeleton from "@/components/ProductCard/ProductCardSkeleton";
import SortBar from "@/components/SortBar/SortBar";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// تولید متادیتای داینامیک و مدیریت سئو طبق استاندارد موتورهای جستجو
export async function generateMetadata({ searchParams }) {
  const resolvedParams = await searchParams;
  const query = typeof resolvedParams?.q === "string" ? resolvedParams.q.trim() : "";

  return {
    title: query ? `نتایج جستجو برای: «${query}»` : "جستجوی محصولات",
    description: query
      ? `مشاهده نتایج جستجو و لیست کالاهای مرتبط با «${query}» با بهترین قیمت و مشخصات فنی.`
      : "جستجوی پیشرفته در میان محصولات دیجیتال، لپ‌تاپ و تجهیزات الکترونیک.",
    // طبق راهنمای رسمی گوگل، صفحات نتایج سرچ داخلی نباید ایندکس شوند تا بودجه خزش هدر نرود، اما لینک‌ها باید فالو شوند
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
      },
    },
    alternates: {
      canonical: "/search",
    },
  };
}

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
      {/* هدر شیشه‌ای نتایج هماهنگ با تم تیره/روشن و افکت شیشه‌ای */}
      <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/55 p-6 shadow-[0_12px_40px_-18px_rgba(30,20,70,0.22)] backdrop-blur-xl in-[.dark]:border-white/10 in-[.dark]:bg-[#100b20]/55 in-[.dark]:shadow-[0_12px_40px_-18px_rgba(0,0,0,0.7)]">
        <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div>
            <h1 className="flex items-center gap-2.5 text-xl font-extrabold text-gray-900 in-[.dark]:text-gray-100 md:text-2xl">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                <FaMagnifyingGlass className="text-lg" />
              </span>
              <span>
                نتایج جستجو برای:{" "}
                <span className="bg-gradient-to-l from-primary to-fuchsia-500 bg-clip-text text-transparent">
                  «{query || "..."}»
                </span>
              </span>
            </h1>
            <p className="mt-2 text-xs font-medium text-gray-600 in-[.dark]:text-gray-400">
              {isError
                ? "خطایی در دریافت اطلاعات رخ داد"
                : query
                ? `تعداد ${totalProducts} کالا پیدا شد`
                : "لطفاً عبارت مورد نظر خود را در نوار جستجو وارد کنید."}
            </p>
          </div>
        </div>
      </div>

      {/* نوار مرتب‌سازی */}
      {products.length > 0 && <SortBar activeSort={currentSort} />}

      {/* حالت خطا */}
      {isError && (
        <div className="rounded-[1.75rem] border border-red-500/20 bg-red-500/10 p-8 text-center text-red-500 backdrop-blur-xl in-[.dark]:border-red-500/30 in-[.dark]:bg-red-950/20">
          <p className="font-semibold">
            متأسفانه در بارگذاری نتایج مشکلی پیش آمد. لطفاً صفحه را رفرش کنید یا مجدداً جستجو نمایید.
          </p>
        </div>
      )}

      {/* حالت بدون وارد کردن کلمه جستجو */}
      {!isError && !query && (
        <div className="relative flex flex-col items-center justify-center rounded-[2rem] border border-white/60 bg-white/45 px-4 py-20 text-center shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur-xl in-[.dark]:border-white/10 in-[.dark]:bg-[#100b20]/50 in-[.dark]:shadow-[0_8px_30px_rgb(0,0,0,0.5)]">
          <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/15 bg-primary/10 text-2xl text-primary shadow-inner">
            <FaMagnifyingGlass />
          </div>
          <h2 className="mb-2 text-lg font-bold text-gray-800 in-[.dark]:text-gray-200">
            جستجو در محصولات
          </h2>
          <p className="max-w-sm text-xs leading-relaxed text-gray-500 in-[.dark]:text-gray-400">
            نام مدل، برند (مانند ایسوس، لنوو، اپل) یا دسته‌بندی دلخواه خود را در کادر بالای سایت وارد نمایید.
          </p>
        </div>
      )}

      {/* حالت بدون نتیجه */}
      {!isError && query && totalProducts === 0 && (
        <div className="relative flex flex-col items-center justify-center rounded-[2rem] border border-white/60 bg-white/45 px-4 py-20 text-center shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur-xl in-[.dark]:border-white/10 in-[.dark]:bg-[#100b20]/50 in-[.dark]:shadow-[0_8px_30px_rgb(0,0,0,0.5)]">
          <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/15 bg-primary/10 text-2xl text-primary shadow-inner">
            <FaMagnifyingGlass />
          </div>
          <h2 className="mb-2 text-lg font-bold text-gray-800 in-[.dark]:text-gray-200">
            محصولی با این مشخصات یافت نشد!
          </h2>
          <p className="max-w-sm text-xs leading-relaxed text-gray-500 in-[.dark]:text-gray-400">
            عبارت «{query}» با هیچ‌یک از محصولات همخوانی نداشت. املای کلمه را بررسی کرده یا نام برند یا مدل دیگری را جستجو کنید.
          </p>
          <Link
            href="/products"
            className="mt-6 rounded-xl border border-primary/20 bg-primary/10 px-6 py-2.5 text-xs font-semibold text-primary transition duration-300 hover:bg-primary hover:text-white"
          >
            مشاهده تمام محصولات
          </Link>
        </div>
      )}

      {/* شبکه نمایش کارت‌های محصول */}
      {!isError && totalProducts > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 md:gap-5">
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
    <main className="relative isolate min-h-screen px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* هاله‌های نوری پس‌زمینه هماهنگ با تم شیشه‌ای */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-32 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl in-[.dark]:bg-primary/15" />
        <div className="absolute -left-36 top-[30rem] h-80 w-80 rounded-full bg-fuchsia-400/10 blur-3xl in-[.dark]:bg-fuchsia-500/10" />
      </div>

      <div className="mx-auto max-w-7xl">
        <Suspense fallback={<ProductCardSkeleton count={12} />}>
          <SearchResultsContent searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
