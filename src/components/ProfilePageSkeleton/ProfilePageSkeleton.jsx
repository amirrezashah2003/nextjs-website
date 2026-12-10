export default function ProfilePageSkeleton(){
    const skeleton = "animate-pulse rounded-xl bg-neutral-200/70 in-[.dark]:bg-white/10";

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