import { Suspense } from "react";
import Link from "next/link";
import { FaMagnifyingGlass, FaArrowLeft } from "react-icons/fa6";
import ProductCard from "@/components/ProductCard/ProductCard";
import ProductCardSkeleton from "@/components/ProductCard/ProductCardSkeleton";
import { prisma } from "@/lib/prisma"; 

async function getProducts(query){
  if (!query || !query.trim()) return [];
  try{
    const products = await prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { info: { contains: query, mode: "insensitive" } },
          { category: { contains: query, mode: "insensitive" } },
          { brand: { contains: query, mode: "insensitive" } },
          { model: { contains: query, mode: "insensitive" } },
        ],
      },
      take: 24,
      orderBy: { id: "asc" },
    });
    return products;
  }
  catch(error){
    console.error("Search error:", error);
    return null; 
  }
}

async function SearchResultsContent({ searchParams }) {
  const params = await searchParams;
  const query = typeof params?.q === "string" ? params.q.trim() : "";
  const products = await getProducts(query);
  const isError = products === null;
  const productCount = isError ? 0 : products.length;
  
  return (
    <main className="min-h-[60vh]">
      {/* سربرگ صفحه جستجو */}
      <div className="mb-8 border-b border-zinc-200 in-[.dark]:border-zinc-800 pb-4">
        <h1 className="text-xl md:text-2xl font-bold text-zinc-800 in-[.dark]:text-zinc-100 flex items-center gap-2">
          <FaMagnifyingGlass className="text-primary text-lg" />
          نتایج جستجو برای: <span className="text-primary">«{query}»</span>
        </h1>
        <p className="text-sm text-zinc-500 in-[.dark]:text-zinc-400 mt-2">
          {isError ? "خطایی در دریافت اطلاعات رخ داد" : `تعداد ${productCount} کالا پیدا شد`}
        </p>
      </div>

      {/* وضعیت بروز خطا */}
      {isError && (
        <div className="bg-red-50 in-[.dark]:bg-red-950/30 border border-red-200 in-[.dark]:border-red-900 rounded-2xl p-6 text-center text-red-600 in-[.dark]:text-red-400">
          <p>خطایی در بارگذاری نتایج رخ داده است. لطفاً مجدداً تلاش کنید.</p>
        </div>
      )}

      {/* وضعیت خالی بودن نتایج */}
      {!isError && productCount === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-20 h-20 rounded-full bg-zinc-100 in-[.dark]:bg-zinc-800 flex items-center justify-center text-zinc-400 text-3xl mb-4">
            <FaMagnifyingGlass />
          </div>
          <h2 className="text-lg font-bold text-zinc-700 in-[.dark]:text-zinc-200 mb-1">
            نتیجه‌ای پیدا نشد!
          </h2>
          <p className="text-sm text-zinc-500 in-[.dark]:text-zinc-400 max-w-md">
            کالایی مطابق با عبارت «{query}» یافت نشد. املای کلمه را بررسی کرده یا با کلمات کلی‌تر جستجو کنید.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            بازگشت به صفحه اصلی
            <FaArrowLeft className="text-xs" />
          </Link>
        </div>
      )}

      {/* گرید محصولات با کامپوننت مشترک ProductCard */}
      {!isError && productCount > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export default function SearchPage({ searchParams }) {
  return (
    <div className="container px-4 py-8">
      <Suspense fallback={ <ProductCardSkeleton />}>
        {/* پاس دادن دقیق searchParams به کامپوننت فرزند */}
        <SearchResultsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
