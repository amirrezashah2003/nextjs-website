// localhost:3000/product/[id]
import Image from "next/image";
import { notFound } from "next/navigation";
import { FaShieldAlt, FaTruck, FaUndo, FaCheckCircle } from 'react-icons/fa';
import { prisma } from "@/lib/prisma";
import AddToCartSection from "@/components/AddToCartSection/AddToCartSection";

async function getProductById(productId){
    try{
        const product = await prisma.product.findUnique({ where: { id: productId } });
        if (!product) return null;
        const finalProduct = { ...product, price: product.price?.toString() ?? "0" };
        return finalProduct;
    }
    catch(error){
        throw new Error("خطا در دریافت اطلاعات از سرور");
    }
}

export default async function ProductPage({ params }){
    const { id } = await params;
    const productId = Number(id);

    // اعتبارسنجی آیدی
    const isValidId = Number.isSafeInteger(productId) && productId >= 1;
    if (!isValidId) {
        notFound();
    }

    const product = await getProductById(productId);
    if(!product){
        notFound();
    }

    // متغیرهای مشترک استایل شیشه‌ای هماهنگ با سایر صفحات
    const glassCard =
        "rounded-3xl border border-white/70 bg-white/65 shadow-[0_20px_70px_-35px_rgba(15,23,42,0.28)] backdrop-blur-2xl in-[.dark]:border-white/10 in-[.dark]:bg-neutral-900/60 in-[.dark]:shadow-black/30";

    const secondaryText = "text-neutral-600 in-[.dark]:text-neutral-400";

    const decorativeBackground = (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
        >
            <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-sky-300/25 blur-3xl in-[.dark]:bg-sky-500/10" />
            <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-indigo-300/25 blur-3xl in-[.dark]:bg-indigo-500/10" />
            <div className="absolute left-1/3 top-1/3 h-64 w-64 rounded-full bg-violet-200/20 blur-3xl in-[.dark]:bg-violet-500/10" />
        </div>
    );

    return (
        <div className="relative min-h-screen overflow-hidden px-4 py-8 text-neutral-900 transition-colors in-[.dark]:text-neutral-100 sm:px-6 sm:py-12">
            {decorativeBackground}

            <div className="relative mx-auto max-w-6xl">
                
                {/* مسیر راهنما (Breadcrumb) */}
                <nav className={`text-sm ${secondaryText} mb-6 flex items-center gap-2`}>
                    <span>خانه</span> / 
                    <span className="uppercase">{product.category}</span> / 
                    <span className="uppercase">{product.brand}</span> / 
                    <span className="text-neutral-900 in-[.dark]:text-white font-medium truncate">{product.model}</span>
                </nav>

                {/* بدنه اصلی صفحه محصول با استایل Glassmorphic */}
                <div className={`${glassCard} p-6 md:p-8`}>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                        
                        {/* ستون اول: تصویر محصول (۵ ستون) */}
                        <div className="lg:col-span-5 flex flex-col gap-4">
                            <div className="relative w-full aspect-square bg-white/40 in-[.dark]:bg-neutral-950/40 rounded-2xl overflow-hidden border border-white/60 in-[.dark]:border-white/10 group shadow-inner">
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
                                <div className="p-3 bg-white/40 in-[.dark]:bg-white/[0.03] border border-white/60 in-[.dark]:border-white/10 rounded-2xl flex flex-col items-center justify-center gap-1.5 text-xs text-neutral-700 in-[.dark]:text-neutral-300 shadow-sm">
                                    <FaShieldAlt className="text-primary text-lg" />
                                    <span>ضمانت اصالت</span>
                                </div>
                                <div className="p-3 bg-white/40 in-[.dark]:bg-white/[0.03] border border-white/60 in-[.dark]:border-white/10 rounded-2xl flex flex-col items-center justify-center gap-1.5 text-xs text-neutral-700 in-[.dark]:text-neutral-300 shadow-sm">
                                    <FaTruck className="text-primary text-lg" />
                                    <span>ارسال سریع</span>
                                </div>
                                <div className="p-3 bg-white/40 in-[.dark]:bg-white/[0.03] border border-white/60 in-[.dark]:border-white/10 rounded-2xl flex flex-col items-center justify-center gap-1.5 text-xs text-neutral-700 in-[.dark]:text-neutral-300 shadow-sm">
                                    <FaUndo className="text-primary text-lg" />
                                    <span>۷ روز ضمانت بازگشت</span>
                                </div>
                            </div>
                        </div>

                        {/* ستون دوم: اطلاعات و خرید (۷ ستون) */}
                        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                            
                            <div className="space-y-4">
                                {/* برند و وضعیت موجودی */}
                                <div className="flex items-center justify-between">
                                    <span className="px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary text-xs font-bold rounded-xl uppercase">
                                        {product.brand}
                                    </span>
                                    <span className="flex items-center gap-1.5 text-emerald-600 in-[.dark]:text-emerald-400 text-xs font-semibold">
                                        <FaCheckCircle /> موجود در انبار
                                    </span>
                                </div>

                                {/* نام محصول */}
                                <h1 className="text-xl md:text-2xl font-black text-neutral-900 in-[.dark]:text-white leading-relaxed">
                                    {product.name}
                                </h1>

                                {/* اطلاعات فنی (info) */}
                                {product.info && (
                                    <p className={`text-sm ${secondaryText} bg-white/45 in-[.dark]:bg-neutral-950/40 p-4 rounded-2xl border border-white/60 in-[.dark]:border-white/10 font-mono shadow-inner`}>
                                        {product.info}
                                    </p>
                                )}

                                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/15 border border-primary/25 text-primary text-xs font-bold">
                                    <span>همراه با ۱۸ ماه گارانتی رسمی</span>
                                </div>
                            </div>

                            {/* بخش قیمت و عملیات خرید */}
                            <div className="pt-6 border-t border-neutral-200/70 in-[.dark]:border-white/10 space-y-6">
                                
                                <div className="flex items-center justify-between">
                                    <span className={`text-sm ${secondaryText}`}>قیمت نهایی:</span>
                                    <div className="text-left">
                                        <span className="text-2xl md:text-3xl font-black text-neutral-900 in-[.dark]:text-white">
                                            {new Intl.NumberFormat("fa-IR").format(BigInt(product.price || 0))}
                                        </span>
                                        <span className={`text-xs ${secondaryText} mr-1`}>تومان</span>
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
    );
}
