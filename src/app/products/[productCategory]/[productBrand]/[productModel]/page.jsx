// localhost:3000/[productCategory]/[productBrand]/[productModel]?page=1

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

const modelMap = {
    rog: "راگ",
    tuf: "تاف",
    zenbook: "زنبوک",
    legion: "لجیون",
    loq: "لوک",
    ideapad: "آدیاپد",
    macbookpro: "مک بوک پرو",
    macbookair: "مک بوک ایر",
    iphone17: "آیفون 17",
    iphone16: "آیفون 16",
    a56: "a 56",
    a36: "a 36",
    poco: "پوکو",
    redmi: "ردمی"
}
const ALLOWED_MODELS = ['rog', 'tuf', 'zenbook', 'legion', 'loq' , 'ideapad' , 'macbookpro' , 'macbookair' , 'iphone17' , 'iphone16' , 'a56' , 'a36' , 'poco' , 'redmi'];
const ALLOWED_BRANDS = ['asus', 'lenovo', 'apple', 'hp', 'msi' , 'samsung' , 'xiaomi' , 'sony' , 'microsoft'];
const ALLOWED_CATEGORIES = ['laptop', 'mobile', 'tablet', 'console'];

const LIMIT = 12












export default async function ProductBrand({ params , searchParams }){
    const { productCategory , productBrand , productModel } = await params
    const { page } = await searchParams
    
    if (
        (productCategory && !ALLOWED_CATEGORIES.includes(productCategory)) || 
        (productBrand && !ALLOWED_BRANDS.includes(productBrand)) ||
        (productModel && !ALLOWED_MODELS.includes(productModel))
    ) {
        notFound();
    }
    const pageNumber = Number.parseInt(page || "1", 10);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
        notFound();
    }

    
    
    
    const modelName = modelMap[productModel] || ""
    const brandName = brandMap[productBrand] || ""
    const categoryName = categoryMap[productCategory] || "محصولات"
    
    
    return(
        <main className="container mx-auto px-4 py-8">  
            <h1 className="text-2xl font-bold mb-8 text-gray-800 in-[.dark]:text-gray-200">محصولات فروشگاه</h1>
            <h2 className="mb-6 text-lg font-medium text-gray-600 in-[.dark]:text-gray-400">
                لیست {categoryName}ی {brandName} {modelName}
            </h2>
            <Suspense fallback={<ProductCardSkeleton />}>
                <ProductList category={productCategory} brand={productBrand} model={productModel} pageNumber={pageNumber}  />
            </Suspense>
        </main>
    )
}











async function ProductList({ category, brand , model , pageNumber }) {
    const { products, totalPages } = await getProductsByCategoryAndBrnadAndModel(category, brand, model, pageNumber);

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










async function getProductsByCategoryAndBrnadAndModel(category , brand , model , pageNumber){
    try{
        const [products , totalProducts] = await Promise.all([
            prisma.product.findMany({
                where : {category : category , brand : brand , model : model},
                skip : (pageNumber - 1) * LIMIT,
                take : LIMIT,
                orderBy : { id : "asc" }
            }),
            prisma.product.count({ where : {category : category , brand : brand , model : model} })
        ])
        const finalProducts = products.map( product => ({
            ...product,
            price : Number(product.price)
        }))
        return { products:finalProducts , totalPages:Math.ceil(totalProducts / LIMIT) }
    }
    catch(error) {
        throw new Error("خطا در دریافت اطلاعات از سرور");
    }
}
