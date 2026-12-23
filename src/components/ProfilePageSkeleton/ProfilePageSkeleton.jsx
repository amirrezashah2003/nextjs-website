// استایل شیشه‌ای، مات و نئونی دقیقاً یکپارچه با صفحه پروفایل اصلی
const glassCard = `
  relative isolate overflow-hidden rounded-2xl border transition-all duration-300 backdrop-blur-2xl
  border-violet-300/60 bg-white/35 shadow-[0_12px_40px_rgba(70,45,120,0.10),inset_0_1px_0_rgba(255,255,255,0.8)]
  in-[.dark]:border-violet-500/30 in-[.dark]:bg-[#100b20]/45 
  in-[.dark]:shadow-[0_16px_40px_rgba(0,0,0,0.4),0_0_28px_rgba(139,92,246,0.14),inset_0_1px_0_rgba(255,255,255,0.12)]
`;

// کامپوننت خط نوری بالای کارت‌ها عین پروفایل
const TopLightBorder = ({ opacity = "via-violet-400/70" }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${opacity} to-transparent`}
  />
);

export default function ProfilePageSkeleton() {
  const skeleton =
    "animate-pulse rounded-xl border border-violet-200/50 bg-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md in-[.dark]:border-white/[0.08] in-[.dark]:bg-white/[0.05] in-[.dark]:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]";

  const skeletonLine =
    "animate-pulse rounded-full border border-violet-200/40 bg-white/45 backdrop-blur-md in-[.dark]:border-white/[0.08] in-[.dark]:bg-white/[0.06]";

  // لکه‌های نوری پس‌زمینه عین صفحه پروفایل (با مهار اسکرول افقی)
  const decorativeBackground = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-violet-600/15 blur-3xl in-[.dark]:bg-violet-600/20" />
      <div className="absolute -left-36 top-[30rem] h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl in-[.dark]:bg-fuchsia-600/15" />
    </div>
  );

  return (
    <div className="relative isolate min-h-screen px-4 py-8 text-gray-900 transition-colors sm:px-6 sm:py-12 in-[.dark]:text-gray-100">
      {decorativeBackground}

      <main className="relative mx-auto max-w-6xl">
        {/* هدر بالای پروفایل */}
        <header
          className={`${glassCard} mb-7 flex flex-col items-center justify-between gap-5 p-5 sm:flex-row sm:p-7`}
        >
          <TopLightBorder />

          <div className="flex w-full items-center gap-4 sm:w-auto">
            {/* باکس آواتار */}
            <div className="h-16 w-16 shrink-0 rounded-2xl border border-violet-500/30 bg-violet-500/10 p-3.5 flex items-center justify-center">
              <div className={`${skeleton} h-full w-full rounded-xl`} />
            </div>

            <div className="min-w-0 flex-1 space-y-2 sm:flex-none">
              <div className={`${skeletonLine} h-3 w-16`} />
              <div className={`${skeletonLine} h-5 w-36 max-w-full`} />
              <div className={`${skeletonLine} h-3.5 w-28 max-w-full`} />
            </div>
          </div>

          {/* دکمه خروج */}
          <div className={`${skeleton} h-10 w-full rounded-xl sm:w-32`} />
        </header>

        {/* بدنه و تب‌ها */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-7 items-start">
          {/* منوی تب‌ها */}
          <nav
            className={`${glassCard} space-y-2 p-3`}
            aria-label="در حال بارگذاری تب‌های حساب کاربری"
          >
            <TopLightBorder />
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className={`${skeleton} h-[46px] w-full rounded-xl`}
              />
            ))}
          </nav>

          {/* محتوای تب فعال */}
          <section
            className={`${glassCard} min-h-[440px] min-w-0 p-5 sm:p-7 lg:col-span-3`}
            aria-label="در حال بارگذاری اطلاعات پروفایل"
          >
            <TopLightBorder />

            {/* عنوان بخش */}
            <div className="mb-6 border-b border-violet-500/15 pb-5">
              <div className={`${skeletonLine} mb-2 h-3 w-20`} />
              <div className={`${skeletonLine} h-6 w-44 max-w-full`} />
            </div>

            {/* فیلدهای فرم */}
            <div className="max-w-xl space-y-5">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="space-y-2">
                  <div className={`${skeletonLine} h-3.5 w-32 max-w-full`} />
                  <div className={`${skeleton} h-12 w-full rounded-xl`} />
                </div>
              ))}

              {/* دکمه ذخیره تغییرات */}
              <div className="pt-2">
                <div className={`${skeleton} h-12 w-full rounded-xl sm:w-52`} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
