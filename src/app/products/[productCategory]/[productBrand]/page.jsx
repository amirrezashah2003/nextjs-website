// localhost:3000/[productCategory]/[productBrand]?page=1
import { notFound } from "next/navigation" 
import ProductCard from "@/components/ProductCard/ProductCard"
import Pagination from "@/components/pagination/pagination"
import { prisma } from "@/lib/prisma";
import { Suspense } from "react";
import ProductCardSkeleton from "@/components/ProductCard/ProductCardSkeleton";

const categoryMap = {
    laptop: "لپتاپ ها",
    mobile: "موبایل ها",
    tablet: "تبلت ها",
    console: "کنسول ها"
};

const brandMap = {
    asus: "ایسوس",
    lenovo: "لنوو",
    apple: "اپل",
    hp: "اچ پی",
    msi: "ام اس آی",
    samsung: "سامسونگ",
    xiaomi: "شیائومی",
    sony: "سونی",
    microsoft: "مایکروسافت"
}
const ALLOWED_BRANDS = ['asus', 'lenovo', 'apple', 'hp', 'msi' , 'samsung' , 'xiaomi' , 'sony' , 'microsoft'];
const ALLOWED_CATEGORIES = ['laptop', 'mobile', 'tablet', 'console'];

const LIMIT = 12 








export default async function ProductBrand({ params , searchParams }){
    const { productCategory , productBrand } = await params 
    const { page } = await searchParams 

    
    if (
        (productCategory && !ALLOWED_CATEGORIES.includes(productCategory)) || 
        (productBrand && !ALLOWED_BRANDS.includes(productBrand))
    ) {
        notFound();
    }
    const pageNumber = Number.parseInt(page || "1", 10);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
        notFound();
    }

    const brandName = brandMap[productBrand] || ""
    const categoryName = categoryMap[productCategory] || "محصولات"


    return(
        <main className="container mx-auto px-4 py-8">  
            <h1 className="text-2xl font-bold mb-8 text-gray-800 in-[.dark]:text-gray-200">محصولات فروشگاه</h1>
            <h2 className="mb-6 text-lg font-medium text-gray-600 in-[.dark]:text-gray-400">لیست {categoryName}ی {brandName}</h2>
    
            <Suspense fallback={<ProductCardSkeleton />}>
                <ProductList category={productCategory} brand={productBrand} pageNumber={pageNumber}></ProductList>
            </Suspense>
        </main>
    )
}




async function ProductList({ category, brand , pageNumber }) {
    const { products, totalPages } = await getProductsByCategoryAndBrand(category, brand, pageNumber);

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








async function getProductsByCategoryAndBrand(category , brand , pageNumber){
    try{
        const [products , totalProducts] = await Promise.all([
            prisma.product.findMany({
                where : { category : category , brand : brand},
                skip : (pageNumber - 1) * LIMIT,
                take : LIMIT,
                orderBy : { id : "asc" }
            }),
            prisma.product.count({ where : { category : category , brand : brand} })
        ])

        // حالا نوع قیمت هارو به نامبر تغییر میدیم
        const finalProducts = products.map( product => ({
            ...product,
            price : Number(product.price)
        }))

        return { products : finalProducts , totalPages: Math.ceil(totalProducts / LIMIT) }
    }
    catch(error){
        throw new Error("خطا در دریافت اطلاعات از سرور");
    }
}