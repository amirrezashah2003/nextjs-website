export default function ProductCardSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <article
          key={i}
          className="
            relative flex flex-col overflow-hidden rounded-2xl p-4
            backdrop-blur-xl
            bg-white/35 in-[.dark]:bg-[#100b20]/45
            border border-white/60 in-[.dark]:border-white/10
            shadow-[0_8px_28px_rgba(70,45,120,0.08),inset_0_1px_0_rgba(255,255,255,0.75)]
            in-[.dark]:shadow-[0_10px_30px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.12)]
          "
        >
          {/* هاله‌ی نوری ظریف در بالای کارت */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent"
          />

          {/* جای تصویر محصول */}
          <div
            className="
              relative mb-4 block aspect-square w-full overflow-hidden rounded-xl
              bg-white/45 in-[.dark]:bg-black/20
              border border-white/60 in-[.dark]:border-white/10
              shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]
              in-[.dark]:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]
            "
          >

          </div>

          {/* جای نام و مشخصات محصول */}
          <div className="flex grow flex-col">
            <div className="mb-3 space-y-2">
              <span
                aria-hidden="true"
                className="animate-pulse block h-3.5 w-11/12 rounded-md bg-violet-500/15 in-[.dark]:bg-violet-300/10"
              />
              <span
                aria-hidden="true"
                className="animate-pulse block h-3.5 w-2/3 rounded-md bg-violet-500/15 in-[.dark]:bg-violet-300/10"
              />
            </div>

            <div className="mb-3 h-10 space-y-2">
              <span
                aria-hidden="true"
                className="animate-pulse block h-2.5 w-full rounded-md bg-violet-500/15 in-[.dark]:bg-violet-300/10"
              />
              <span
                aria-hidden="true"
                className="animate-pulse block h-2.5 w-4/5 rounded-md bg-violet-500/15 in-[.dark]:bg-violet-300/10"
              />
            </div>
          </div>

          {/* جای قیمت و دکمه */}
          <div
            className="
              mt-auto flex items-center justify-between gap-2 border-t
              border-violet-200/60 in-[.dark]:border-white/10 pt-4
            "
          >
            <span
              aria-hidden="true"
              className="animate-pulse block h-4 w-24 rounded-md bg-violet-500/15 in-[.dark]:bg-violet-300/10"
            />

            <div className="shrink-0 rounded-lg px-3 py-1.5">
              <span
                aria-hidden="true"
                className="animate-pulse block h-3.5 w-14 rounded-md bg-violet-500/15 in-[.dark]:bg-violet-300/10"
              />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
