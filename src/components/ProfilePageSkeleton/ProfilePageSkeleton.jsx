export default function ProfilePageSkeleton(){
    const skeleton = "animate-pulse rounded-xl border border-violet-200/45 bg-white/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md in-[.dark]:border-white/[0.08] in-[.dark]:bg-white/[0.06] in-[.dark]:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]";
    const glassCard = "rounded-3xl border border-white/60 bg-white/40 shadow-[0_18px_55px_-32px_rgba(70,45,120,0.25),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-2xl in-[.dark]:border-white/10 in-[.dark]:bg-[#100b20]/45 in-[.dark]:shadow-[0_16px_45px_-25px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)]";
    const decorativeBackground = (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-sky-300/25 blur-3xl in-[.dark]:bg-sky-500/10" />
        <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-indigo-300/25 blur-3xl in-[.dark]:bg-indigo-500/10" />
        <div className="absolute left-1/3 top-1/3 h-64 w-64 rounded-full bg-violet-200/20 blur-3xl in-[.dark]:bg-violet-500/10" />
      </div>
    );

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-8 text-neutral-900 transition-colors in-[.dark]:text-neutral-100 sm:px-6 sm:py-12">
      {decorativeBackground}

      <main className="relative mx-auto max-w-6xl">
        {/* هدر پروفایل */}
        <header
          className={`${glassCard} mb-7 flex flex-col items-center justify-between gap-5 p-5 sm:flex-row sm:p-7`}
        >
          <div className="flex w-full items-center gap-4 sm:w-auto">
            <div className={`${skeleton} h-16 w-16 shrink-0 rounded-2xl`} />

            <div className="min-w-0 flex-1 space-y-2 sm:flex-none">
              <div className={`${skeleton} h-3 w-20`} />
              <div className={`${skeleton} h-6 w-36 max-w-full`} />
              <div className={`${skeleton} h-4 w-32 max-w-full`} />
            </div>
          </div>

          <div className={`${skeleton} h-10 w-full rounded-xl sm:w-36`} />
        </header>

        {/* تب‌ها و محتوای اصلی */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-7">
          <nav
            className={`${glassCard} h-fit space-y-2 p-3`}
            aria-label="در حال بارگذاری تب‌های حساب کاربری"
          >
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className={`${skeleton} h-[52px] w-full rounded-2xl`}
              />
            ))}
          </nav>

          <section
            className={`${glassCard} min-h-[430px] min-w-0 p-5 sm:p-7 lg:col-span-3`}
            aria-label="در حال بارگذاری اطلاعات پروفایل"
          >
            {/* عنوان بخش */}
            <div className="mb-6 border-b border-neutral-200/70 pb-5 in-[.dark]:border-white/10">
              <div className={`${skeleton} mb-2 h-3 w-24`} />
              <div className={`${skeleton} h-6 w-48 max-w-full`} />
            </div>

            {/* فیلدهای فرم */}
            <div className="max-w-xl space-y-5">
              {[1, 2, 3, 4].map((item) => (
                <div key={item}>
                  <div className={`${skeleton} mb-2 h-4 w-36 max-w-full`} />
                  <div className={`${skeleton} h-12 w-full rounded-xl`} />
                </div>
              ))}

              {/* دکمه ذخیره */}
              <div className={`${skeleton} h-12 w-full rounded-xl sm:w-52`} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
