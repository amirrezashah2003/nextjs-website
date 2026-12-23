// localhost:3000/product/[id]
import Image from "next/image";
import { notFound } from "next/navigation";
import { FaShieldAlt, FaTruck, FaUndo, FaCheckCircle } from "react-icons/fa";
import { prisma } from "@/lib/prisma";
import AddToCartSection from "@/components/AddToCartSection/AddToCartSection";

async function getProductById(productId) {
  try {
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product) return null;
    const finalProduct = {
      ...product,
      price: product.price?.toString() ?? "0",
    };
    return finalProduct;
  } catch (error) {
    throw new Error("خطا در دریافت اطلاعات از سرور");
  }
}

// استایل شیشه‌ای هماهنگ با سایر صفحات و سکشن‌های پروژه
const glassCard = `
  relative isolate overflow-hidden rounded-2xl border transition-all duration-300 backdrop-blur-2xl
  border-violet-300/60 bg-white/35 shadow-[0_12px_40px_rgba(70,45,120,0.10),inset_0_1px_0_rgba(255,255,255,0.8)]
  in-[.dark]:border-violet-500/30 in-[.dark]:bg-[#100b20]/45 
  in-[.dark]:shadow-[0_16px_40px_rgba(0,0,0,0.4),0_0_28px_rgba(139,92,246,0.14),inset_0_1px_0_rgba(255,255,255,0.12)]
`;

// خط نور ظریف بالای کارت‌های شیشه‌ای
const TopLightBorder = ({ opacity = "via-violet-400/70" }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${opacity} to-transparent`}
  />
);

export default async function ProductPage({ params }) {
  const { id } = await params;
  const productId = Number(id);

  // اعتبارسنجی آیدی
  const isValidId = Number.isSafeInteger(productId) && productId >= 1;
  if (!isValidId) {
    notFound();
  }

  const product = await getProductById(productId);
  if (!product) {
    notFound();
  }

  const secondaryText = "text-neutral-600 in-[.dark]:text-neutral-300/80";

  // افکت پس‌زمینه نئونی بنفش و فوشیا (مهارشده در overflow-hidden برای جلوگیری از اسکرول افقی)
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
        {/* مسیر راهنما (Breadcrumb) */}
        <nav
          className={`text-sm ${secondaryText} mb-6 flex items-center gap-2 overflow-x-auto pb-1`}
        >
          <span>خانه</span> /
          <span className="uppercase font-medium">{product.category}</span> /
          <span className="uppercase font-medium">{product.brand}</span> /
          <span className="text-violet-600 in-[.dark]:text-violet-400 font-semibold truncate">
            {product.model}
          </span>
        </nav>

        {/* بدنه اصلی شیشه‌ای محصول */}
        <div className={`${glassCard} p-6 sm:p-8 lg:p-10`}>
          <TopLightBorder />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* ستون تصویر محصول و بنرها (۵ ستون) */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-violet-200/50 bg-white/40 shadow-inner backdrop-blur-md in-[.dark]:border-violet-500/20 in-[.dark]:bg-white/[0.03]">
                <Image
                  src={product.img}
                  alt={product.name}
                  fill
                  priority
                  className="object-contain p-6 transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
              </div>

              {/* بنرهای ویژگی‌های خرید */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-violet-200/50 bg-white/45 p-3 text-xs font-medium text-neutral-800 shadow-sm backdrop-blur-md in-[.dark]:border-white/[0.08] in-[.dark]:bg-white/[0.04] in-[.dark]:text-neutral-200">
                  <FaShieldAlt className="text-lg text-violet-500 in-[.dark]:text-violet-400" />
                  <span>ضمانت اصالت</span>
                </div>
                <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-violet-200/50 bg-white/45 p-3 text-xs font-medium text-neutral-800 shadow-sm backdrop-blur-md in-[.dark]:border-white/[0.08] in-[.dark]:bg-white/[0.04] in-[.dark]:text-neutral-200">
                  <FaTruck className="text-lg text-violet-500 in-[.dark]:text-violet-400" />
                  <span>ارسال سریع</span>
                </div>
                <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-violet-200/50 bg-white/45 p-3 text-xs font-medium text-neutral-800 shadow-sm backdrop-blur-md in-[.dark]:border-white/[0.08] in-[.dark]:bg-white/[0.04] in-[.dark]:text-neutral-200">
                  <FaUndo className="text-lg text-violet-500 in-[.dark]:text-violet-400" />
                  <span>۷ روز ضمانت</span>
                </div>
              </div>
            </div>

            {/* ستون اطلاعات، قیمت و خرید (۷ ستون) */}
            <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
              <div className="space-y-4">
                {/* برند و وضعیت موجودی */}
                <div className="flex items-center justify-between">
                  <span className="rounded-xl border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violet-700 in-[.dark]:text-violet-300">
                    {product.brand}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 in-[.dark]:text-emerald-400">
                    <FaCheckCircle /> موجود در انبار
                  </span>
                </div>

                {/* عنوان کالا */}
                <h1 className="text-xl font-black leading-relaxed text-neutral-900 in-[.dark]:text-white sm:text-2xl">
                  {product.name}
                </h1>

                {/* مشخصات / توضیحات کوتاه */}
                {product.info && (
                  <p
                    className={`rounded-2xl border border-violet-200/50 bg-white/45 p-4 font-mono text-sm leading-relaxed shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-md in-[.dark]:border-white/[0.08] in-[.dark]:bg-white/[0.04] in-[.dark]:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ${secondaryText}`}
                  >
                    {product.info}
                  </p>
                )}

                {/* بج گارانتی */}
                <div className="inline-flex items-center gap-2 rounded-xl border border-violet-500/25 bg-violet-500/10 px-3.5 py-1.5 text-xs font-bold text-violet-700 in-[.dark]:text-violet-300">
                  <FaShieldAlt className="text-violet-500 in-[.dark]:text-violet-400" />
                  <span>همراه با ۱۸ ماه گارانتی رسمی شرکتی</span>
                </div>
              </div>

              {/* بخش قیمت نهایی و دکمه‌های سفارش */}
              <div className="space-y-6 border-t border-violet-500/15 pt-6">
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${secondaryText}`}>
                    قیمت نهایی:
                  </span>
                  <div className="text-left">
                    <span className="text-2xl font-black text-neutral-900 in-[.dark]:text-white sm:text-3xl">
                      {new Intl.NumberFormat("fa-IR").format(
                        BigInt(product.price || 0)
                      )}
                    </span>
                    <span className={`mr-1 text-xs ${secondaryText}`}>
                      تومان
                    </span>
                  </div>
                </div>

                {/* کلاینت کامپوننت افزودن به سبد خرید */}
                <AddToCartSection product={product} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
