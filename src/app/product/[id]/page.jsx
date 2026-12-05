// localhost:3000/product/[id]
import Image from "next/image"
import { notFound } from "next/navigation"
import { FaShieldAlt, FaTruck, FaUndo, FaCheckCircle } from 'react-icons/fa';
import { prisma } from "@/lib/prisma"
import AddToCartSection from "@/components/AddToCartSection/AddToCartSection";



async function getProductById(productId){
    try{
        const product = await prisma.product.findUnique({where : {id : productId}})
        const finalProduct = {...product , price : Number(product.price) }
        return finalProduct
    }
    catch(error){
        throw new Error("خطا در دریافت اطلاعات از سرور");
    }
}





export default async function ProductPage({ params }){
    const { id } = await params
    const productId = Number(id)

    // اعتبارسنجی اینکه آیا آیدی عددی بین ۱ تا ۱۰۰ است یا خیر
    const isValidId = !isNaN(productId) && productId >= 1 && productId <= 100;

    // اگر آیدی نامعتبر بود، بلافاصله ارور 404 لود می‌شود
    if (!isValidId) {
        notFound();
    }

    const product = await getProductById(productId)
    if(!product){
        notFound()
    }

    return (
        <div className="min-h-screen bg-gray-50 in-[.dark]:bg-gray-950 py-8 transition-colors">

            <div className="container px-4">
                
                {/* مسیر راهنما (Breadcrumb) */}
                <nav className="text-sm text-gray-500 in-[.dark]:text-gray-400 mb-6 flex items-center gap-2">
                    <span>خانه</span> / 
                    <span className="uppercase">{product.category}</span> / 
                    <span className="uppercase">{product.brand}</span> / 
                    <span className="text-gray-900 in-[.dark]:text-white font-medium truncate">{product.model}</span>
                </nav>

                {/* بدنه اصلی صفحه محصول */}
                <div className="bg-white in-[.dark]:bg-gray-900 border border-gray-200 in-[.dark]:border-gray-800 rounded-2xl p-6 md:p-8 shadow-sm">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                        
                        {/* ستون اول: تصویر محصول (۵ ستون) */}
                        <div className="lg:col-span-5 flex flex-col gap-4">
                            <div className="relative w-full aspect-square bg-gray-100 in-[.dark]:bg-gray-800 rounded-xl overflow-hidden border border-gray-100 in-[.dark]:border-gray-800 group">
                                <Image
                                    src={product.img}
                                    alt={product.name}
                                    fill
                                    className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                                    sizes="(max-width: 768px) 100vw, 40vw"
                                />
                            </div>

                            {/* بنرهای ویژگی‌های خرید */}
                            <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                                <div className="p-3 bg-gray-50 in-[.dark]:bg-gray-800/50 rounded-xl flex flex-col items-center justify-center gap-1 text-xs text-gray-600 in-[.dark]:text-gray-400">
                                    <FaShieldAlt className="text-primary-hover text-lg" />
                                    <span>ضمانت اصالت</span>
                                </div>
                                <div className="p-3 bg-gray-50 in-[.dark]:bg-gray-800/50 rounded-xl flex flex-col items-center justify-center gap-1 text-xs text-gray-600 in-[.dark]:text-gray-400">
                                    <FaTruck className="text-primary-hover text-lg" />
                                    <span>ارسال سریع</span>
                                </div>
                                <div className="p-3 bg-gray-50 in-[.dark]:bg-gray-800/50 rounded-xl flex flex-col items-center justify-center gap-1 text-xs text-gray-600 in-[.dark]:text-gray-400">
                                    <FaUndo className="text-primary-hover text-lg" />
                                    <span>۷ روز ضمانت بازگشت</span>
                                </div>
                            </div>
                        </div>

                        {/* ستون دوم: اطلاعات و خرید (۷ ستون) */}
                        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                            
                            <div className="space-y-4">
                                {/* برند و وضعیت موجودی */}
                                <div className="flex items-center justify-between">
                                    <span className="px-3 py-1 bg-indigo-50 in-[.dark]:bg-indigo-950/50 text-primary-hover in-[.dark]:text-primary text-xs font-bold rounded-full uppercase">
                                        {product.brand}
                                    </span>
                                    <span className="flex items-center gap-1 text-emerald-600 in-[.dark]:text-emerald-400 text-xs font-semibold">
                                        <FaCheckCircle /> موجود در انبار
                                    </span>
                                </div>

                                {/* نام محصول */}
                                <h1 className="text-xl md:text-2xl font-bold text-gray-900 in-[.dark]:text-white leading-relaxed">
                                    {product.name}
                                </h1>

                                {/* اطلاعات فنی (info) */}
                                {product.info && (
                                    <p className="text-sm text-gray-500 in-[.dark]:text-gray-400 bg-gray-50 in-[.dark]:bg-gray-800/50 p-3 rounded-xl border border-gray-100 in-[.dark]:border-gray-800 font-mono">
                                        {product.info}
                                    </p>
                                )}

                                <p className="bg-primary inline-block text-gray-100 py-1 px-3 rounded-xl">همراه با 18 ماه گارانتی</p>
                            </div>

                            {/* بخش قیمت و عملیات خرید */}
                            <div className="pt-6 border-t border-gray-100 in-[.dark]:border-gray-800 space-y-6">
                                
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500 in-[.dark]:text-gray-400">قیمت نهایی:</span>
                                    <div className="text-left">
                                        <span className="text-2xl md:text-3xl font-black text-gray-900 in-[.dark]:text-white">
                                            {product.price ? product.price.toLocaleString() : '۰'}
                                        </span>
                                        <span className="text-xs text-gray-500 mr-1">تومان</span>
                                    </div>
                                </div>

                                {/* تعداد و دکمه سبد خرید */}
                                <AddToCartSection product={product} />
                            </div>

                        </div>

                    </div>
                </div>

            </div>
        </div>
    )
}
