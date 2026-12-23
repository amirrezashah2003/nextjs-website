// استایل شیشه‌ای، مات و نئونی کاملاً هماهنگ با صفحه اصلی پروداکت
const glassCard = `
  relative isolate overflow-hidden rounded-2xl border transition-all duration-300 backdrop-blur-2xl
  border-violet-300/60 bg-white/35 shadow-[0_12px_40px_rgba(70,45,120,0.10),inset_0_1px_0_rgba(255,255,255,0.8)]
  in-[.dark]:border-violet-500/30 in-[.dark]:bg-[#100b20]/45 
  in-[.dark]:shadow-[0_16px_40px_rgba(0,0,0,0.4),0_0_28px_rgba(139,92,246,0.14),inset_0_1px_0_rgba(255,255,255,0.12)]
`;

// خط نور ظریف بالای کارت
const TopLightBorder = ({ opacity = "via-violet-400/70" }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${opacity} to-transparent`}
  />
);

export default function ProductLoading() {
  // المان‌های انیمیشن پالس با حالت گلس و شیشه‌ای
  const skeleton =
    "animate-pulse rounded-xl border border-violet-200/50 bg-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md in-[.dark]:border-white/[0.08] in-[.dark]:bg-white/[0.05] in-[.dark]:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]";

  const skeletonLine =
    "animate-pulse rounded-full border border-violet-200/40 bg-white/45 backdrop-blur-md in-[.dark]:border-white/[0.08] in-[.dark]:bg-white/[0.06]";

  // پس‌زمینه نئونی بنفش و فوشیا (مهارشده در overflow-hidden برای جلوگیری از اسکرول افقی)
  const decorativeBackground = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-violet-600/15 blur-3xl in-[.dark]:bg-violet-600/20" />
      <div className="absolute -left-36 top-[28rem] h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl in-[.dark]:bg-fuchsia-600/15" />
    </div>
  );

  return (
    <div className="relative isolate min-h-screen px-4 py-8 text-neutral-900 transition-colors in-[.dark]:text-neutral-100 sm:px-6 sm:py-12">
      {decorativeBackground}

      <div className="relative mx-auto max-w-6xl">
        {/* اسکلتن مسیر راهنما (Breadcrumb) */}
        <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-1 text-sm text-neutral-400 in-[.dark]:text-neutral-600">
          <div className={`${skeletonLine} h-3.5 w-10`} />
          <span>/</span>
          <div className={`${skeletonLine} h-3.5 w-16`} />
          <span>/</span>
          <div className={`${skeletonLine} h-3.5 w-14`} />
          <span>/</span>
          <div className={`${skeletonLine} h-3.5 w-24`} />
        </div>

        {/* کارت اصلی شیشه‌ای محصول */}
        <div className={`${glassCard} p-6 sm:p-8 lg:p-10`}>
          <TopLightBorder />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* ستون اول: کادر عکس و ۳ بنر زیر آن (۵ ستون) */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              {/* کادر تصویر */}
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-violet-200/50 bg-white/40 p-6 flex items-center justify-center shadow-inner backdrop-blur-md in-[.dark]:border-violet-500/20 in-[.dark]:bg-white/[0.03]">
                <div className={`${skeleton} h-3/4 w-3/4 rounded-2xl`} />
              </div>

              {/* سه بنر ویژگی‌های خرید */}
              <div className="grid grid-cols-3 gap-3 text-center">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="flex flex-col items-center justify-center gap-2 rounded-xl border border-violet-200/50 bg-white/45 p-3 shadow-sm backdrop-blur-md in-[.dark]:border-white/[0.08] in-[.dark]:bg-white/[0.04]"
                  >
                    <div className={`${skeleton} h-5 w-5 rounded-full`} />
                    <div className={`${skeletonLine} h-3 w-14`} />
                  </div>
                ))}
              </div>
            </div>

            {/* ستون دوم: اطلاعات فنی، قیمت و دکمه خرید (۷ ستون) */}
            <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
              <div className="space-y-4">
                {/* برند و وضعیت انبار */}
                <div className="flex items-center justify-between">
                  <div className={`${skeleton} h-6 w-20 rounded-xl`} />
                  <div className={`${skeletonLine} h-4 w-24`} />
                </div>

                {/* عنوان کالا (دو خطی) */}
                <div className="space-y-2 pt-1">
                  <div className={`${skeletonLine} h-6 w-5/6 max-w-full`} />
                  <div className={`${skeletonLine} h-6 w-3/5 max-w-full`} />
                </div>

                {/* باکس مشخصات / اطلاعات فنی */}
                <div className="rounded-2xl border border-violet-200/50 bg-white/45 p-4 space-y-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md in-[.dark]:border-white/[0.08] in-[.dark]:bg-white/[0.04] in-[.dark]:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <div className={`${skeletonLine} h-3.5 w-full`} />
                  <div className={`${skeletonLine} h-3.5 w-4/5`} />
                  <div className={`${skeletonLine} h-3.5 w-2/3`} />
                </div>

                {/* بج گارانتی */}
                <div className={`${skeleton} h-8 w-56 rounded-xl`} />
              </div>

              {/* بخش قیمت نهایی و عملیات خرید */}
              <div className="space-y-6 border-t border-violet-500/15 pt-6">
                {/* قیمت */}
                <div className="flex items-center justify-between">
                  <div className={`${skeletonLine} h-4 w-16`} />
                  <div className={`${skeleton} h-8 w-36`} />
                </div>

                {/* دکمه‌های شمارنده و افزودن به سبد خرید */}
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className={`${skeleton} h-12 w-full rounded-xl sm:w-32`} />
                  <div className={`${skeleton} h-12 w-full flex-1 rounded-xl`} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
