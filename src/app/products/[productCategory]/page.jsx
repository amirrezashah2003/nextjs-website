// localhost:3000/products/[productCategory]?page=1

import { notFound } from "next/navigation" 
import ProductCard from "@/components/ProductCard/ProductCard";
import Pagination from "@/components/pagination/pagination";
import { prisma } from "@/lib/prisma";
import { Suspense } from "react";
import ProductCardSkeleton from "@/components/ProductCard/ProductCardSkeleton";


const categoryMap = {
    laptop: "لپتاپ ها",
    mobile: "موبایل ها",
    tablet: "تبلت ها",
    console: "کنسول ها"
};
const ALLOWED_CATEGORIES = ['laptop', 'mobile', 'tablet', 'console'];

// هرصفحه حداکثر 12 محصول رو نشان بده
const LIMIT = 12












export default async function ProductCategory({ params , searchParams }) {
    const { productCategory } = await params
    const { page } = await searchParams
    
    // ۱. گرفتن کتگوری از پارامتر، اگر نبود یعنی صفحه اصلی است و اگر هم بود اما کتگوری اشتباهی بود نات فاوند رو نشونش بده
    if (productCategory && !ALLOWED_CATEGORIES.includes(productCategory)) {
        notFound();
    }
    const pageNumber = Number.parseInt(page || "1", 10);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
        notFound();
    }
    
    // ۲. تعیین عنوان: اگر myName نبود، یعنی صفحه اصلی است
    const title = productCategory ? (categoryMap[productCategory] || "محصولات") : "محصولات ویژه";


    return (
        <main className="container mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-8 text-gray-800 in-[.dark]:text-gray-200">فروشگاه ما</h1>
            <h2 className="mb-5 text-lg">{title}</h2>
            <Suspense fallback={<ProductCardSkeleton />}>
                <ProductList category={productCategory} pageNumber={pageNumber} />
            </Suspense>
        </main>
    );
}










async function ProductList({ category, pageNumber }) {
    const { products, totalPages } = await getProductsByCategory(category, pageNumber);

    if (products.length === 0) {
        return <p className="text-center py-12 text-zinc-500">محصولی در این صفحه یافت نشد.</p>;
    }

    return (
        <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            <Pagination totalPages={totalPages} currentPage={pageNumber} />
        </>
    );
}





async function getProductsByCategory(category , pageNumber){
    const whereClause = category ? { category: category } : {};
    try{
        const [products, totalProducts] = await Promise.all([
            prisma.product.findMany({
                where: whereClause, // استفاده از متغیر شرطی
                skip: (pageNumber - 1) * LIMIT,
                take: LIMIT,
                orderBy: { id: "asc" }
            }),
            prisma.product.count({ where: whereClause }) 
        ]);
        
        // حالا نوع قیمت هارو به نامبر تغییر میدیم
        const finalProducts = products.map( product => ({
            ...product,
            price : Number(product.price)
        }))

        
        return { products : finalProducts , totalPages: Math.ceil(totalProducts / LIMIT) }
    }
    catch(error){
        throw new Error("خطا در دریافت اطلاعات از دیتابیس");
    } 
}





