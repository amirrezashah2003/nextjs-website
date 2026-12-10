export default function ProductLoading() {
    // کلاس‌های شیشه‌ای و انیمیشن سازگار با تم دارک و لایت
    const glassCard =
        "rounded-3xl border border-white/70 bg-white/65 shadow-[0_20px_70px_-35px_rgba(15,23,42,0.28)] backdrop-blur-2xl in-[.dark]:border-white/10 in-[.dark]:bg-neutral-900/60 in-[.dark]:shadow-black/30";

    const pulseBlock =
        "animate-pulse bg-neutral-200/80 in-[.dark]:bg-neutral-800/80 rounded-xl";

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
        <div className="relative min-h-screen overflow-hidden px-4 py-8 sm:px-6 sm:py-12">
            {decorativeBackground}

            <div className="relative mx-auto max-w-6xl">
                
                {/* اسکلتن Breadcrumb */}
                <div className="mb-6 flex items-center gap-2">
                    <div className={`h-4 w-10 ${pulseBlock}`} />
                    <span className="text-neutral-300 in-[.dark]:text-neutral-700">/</span>
                    <div className={`h-4 w-16 ${pulseBlock}`} />
                    <span className="text-neutral-300 in-[.dark]:text-neutral-700">/</span>
                    <div className={`h-4 w-14 ${pulseBlock}`} />
                    <span className="text-neutral-300 in-[.dark]:text-neutral-700">/</span>
                    <div className={`h-4 w-28 ${pulseBlock}`} />
                </div>

                {/* کارت اصلی شیشه‌ای */}
                <div className={`${glassCard} p-6 md:p-8`}>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                        
                        {/* ستون اول: عکس محصول و ۳ بنر زیرش (۵ ستون) */}
                        <div className="lg:col-span-5 flex flex-col gap-4">
                            {/* کادر عکس */}
                            <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-white/60 in-[.dark]:border-white/10 bg-white/40 in-[.dark]:bg-neutral-950/40 p-6 flex items-center justify-center">
                                <div className={`w-3/4 h-3/4 ${pulseBlock} rounded-2xl`} />
                            </div>

                            {/* سه بنر کوچک ویژگی‌های خرید */}
                            <div className="grid grid-cols-3 gap-2 pt-2">
                                {[1, 2, 3].map((item) => (
                                    <div
                                        key={item}
                                        className="p-3 bg-white/40 in-[.dark]:bg-white/[0.03] border border-white/60 in-[.dark]:border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2"
                                    >
                                        <div className={`w-5 h-5 rounded-full ${pulseBlock}`} />
                                        <div className={`h-3 w-14 ${pulseBlock}`} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ستون دوم: مشخصات و بخش خرید (۷ ستون) */}
                        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                            
                            <div className="space-y-4">
                                {/* برند و وضعیت موجودی */}
                                <div className="flex items-center justify-between">
                                    <div className={`h-6 w-16 rounded-xl ${pulseBlock}`} />
                                    <div className={`h-4 w-24 ${pulseBlock}`} />
                                </div>

                                {/* عنوان و نام محصول (دو خطی) */}
                                <div className="space-y-2 pt-1">
                                    <div className={`h-7 w-5/6 ${pulseBlock}`} />
                                    <div className={`h-7 w-3/5 ${pulseBlock}`} />
                                </div>

                                {/* باکس توضیحات فنی (info) */}
                                <div className="p-4 rounded-2xl border border-white/60 in-[.dark]:border-white/10 bg-white/45 in-[.dark]:bg-neutral-950/40 space-y-2">
                                    <div className={`h-3.5 w-full ${pulseBlock}`} />
                                    <div className={`h-3.5 w-4/5 ${pulseBlock}`} />
                                    <div className={`h-3.5 w-2/3 ${pulseBlock}`} />
                                </div>

                                {/* نشان گارانتی */}
                                <div className={`h-7 w-48 rounded-xl ${pulseBlock}`} />
                            </div>

                            {/* بخش قیمت و دکمه افزودن به سبد خرید */}
                            <div className="pt-6 border-t border-neutral-200/70 in-[.dark]:border-white/10 space-y-6">
                                
                                {/* ردیف قیمت */}
                                <div className="flex items-center justify-between">
                                    <div className={`h-4 w-20 ${pulseBlock}`} />
                                    <div className={`h-8 w-32 ${pulseBlock}`} />
                                </div>

                                {/* دکمه خرید و تغییر تعداد */}
                                <div className="flex gap-3">
                                    <div className={`h-14 w-28 rounded-xl ${pulseBlock}`} />
                                    <div className={`h-14 flex-1 rounded-xl ${pulseBlock}`} />
                                </div>

                            </div>

                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}
