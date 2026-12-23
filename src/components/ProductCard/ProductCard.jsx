import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <article
      className="animate-float-in
        group relative flex flex-col overflow-hidden rounded-2xl p-4
        backdrop-blur-xl
        bg-white/35 in-[.dark]:bg-[#100b20]/45
        border border-white/60 in-[.dark]:border-white/10
        shadow-[0_8px_28px_rgba(70,45,120,0.08),inset_0_1px_0_rgba(255,255,255,0.75)]
        in-[.dark]:shadow-[0_10px_30px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.12)]
        transition-all duration-300 ease-out
        hover:-translate-y-2
        hover:border-violet-300/80 in-[.dark]:hover:border-violet-400/40
        hover:shadow-[0_16px_40px_rgba(124,58,237,0.16),inset_0_1px_0_rgba(255,255,255,0.85)]
        in-[.dark]:hover:shadow-[0_16px_40px_rgba(0,0,0,0.4),0_0_22px_rgba(139,92,246,0.14),inset_0_1px_0_rgba(255,255,255,0.16)]
      "
    >
      {/* هاله‌ی نوری ظریف در بالای کارت */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent"
      />

      {/* تصویر محصول */}
      <div className="pointer-events-none absolute right-6 top-6 z-10 rounded-full border border-primary/15 bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary backdrop-blur-md">
        {product.brand}
      </div>

      <Link
        href={`/product/${product.id}`}
        aria-label={`مشاهده ${product.name}`}
          className="
          relative mb-4 block aspect-square w-full overflow-hidden rounded-xl
          bg-white/45 in-[.dark]:bg-black/20
          border border-white/60 in-[.dark]:border-white/10
          shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]
          in-[.dark]:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]
        "
      >
        <Image
          src={product.img}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </Link>

      {/* نام و مشخصات محصول */}
      <div className="flex grow flex-col">
        <Link href={`/product/${product.id}`} className="rounded-sm">
          <h3
            className="
              mb-3 line-clamp-2 text-sm font-bold leading-relaxed
              text-gray-800 in-[.dark]:text-gray-100
              transition-colors group-hover:text-violet-700
              in-[.dark]:group-hover:text-violet-300
            "
          >
            {product.name}
          </h3>
        </Link>

        <p
          className="
            mb-3 h-10 line-clamp-2 text-xs leading-5
            text-gray-600 in-[.dark]:text-gray-400
          "
        >
          {product.info}
        </p>
      </div>

      {/* قیمت و دکمه */}
      <div
        className="
          mt-auto flex items-center justify-between gap-2 border-t
          border-violet-200/60 in-[.dark]:border-white/10 pt-4
        "
      >
        <span className="text-base font-black text-violet-700 in-[.dark]:text-violet-300">
          {new Intl.NumberFormat("fa-IR").format(product.price)}
          <span className="mr-1 text-[10px] font-normal text-gray-500 in-[.dark]:text-gray-400">
            تومان
          </span>
        </span>

        <Link
          href={`/product/${product.id}`}
          className="
            shrink-0 rounded-lg border border-violet-400/60
            bg-violet-500/10 px-3 py-1.5 text-xs font-semibold
            text-violet-700 transition-all duration-200
            hover:border-violet-600 hover:bg-violet-600 hover:text-white!
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500
            focus-visible:ring-offset-2 focus-visible:ring-offset-transparent
            in-[.dark]:border-violet-400/35 in-[.dark]:bg-violet-400/10
            in-[.dark]:text-violet-300
            in-[.dark]:hover:border-violet-400 in-[.dark]:hover:bg-violet-500
            in-[.dark]:hover:text-white
          "
        >
          مشاهده
        </Link>
      </div>
    </article>
  );
}
