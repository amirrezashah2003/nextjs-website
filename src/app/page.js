// localhost:3000/
// ISR
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  FaLaptop, 
  FaMobileScreenButton, 
  FaTabletScreenButton, 
  FaGamepad, 
  FaArrowLeft, 
  FaShieldHalved,
  FaTruckFast,
  FaHeadset,
  FaBolt
} from "react-icons/fa6";
import CarouselsSection from "@/components/CarouselsSection/CarouselsSection";
import ProductCarouselSkeleton from "@/components/CarouselsSection/productCarouselSkeleton";


export const revalidate = 600;





// تنظیمات حرفه‌ای متادیتا برای صفحه اصلی (SEO & Social Cards)
export const metadata = {
  // با absolute از دو بار افتادن عنوان فروشگاه به خاطر قالب layout جلوگیری می‌کنیم
  title: {
    absolute: "فروشگاه آنلاین امیررضا | خرید تخصصی لپ‌تاپ، موبایل، تبلت و کنسول بازی",
  },
  description:
    "مرجع تخصصی خرید آنلاین لپ‌تاپ‌های گیمینگ و مهندسی، گوشی‌های هوشمند پرچمدار، تبلت و کنسول‌های بازی با گارانتی معتبر، ارسال فوری به سراسر کشور و ضمانت اصالت کالا.",
  keywords: [
    "خرید لپ تاپ گیمینگ",
    "قیمت لپ تاپ ایسوس",
    "خرید گوشی موبایل",
    "قیمت تبلت سامسونگ و اپل",
    "خرید کنسول بازی ps5",
    "خرید ایکس باکس",
    "فروشگاه آنلاین کالای دیجیتال",
    "فروشگاه امیررضا",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "فروشگاه آنلاین امیررضا | مرجع تخصصی کالای دیجیتال",
    description:
      "جدیدترین لپ‌تاپ‌های گیمینگ، موبایل، تبلت و کنسول‌های نسل جدید را با تضمین اصالت و بهترین قیمت بازار آنلاین سفارش دهید.",
    url: "/",
    siteName: "فروشگاه دیجیتال امیررضا",
    locale: "fa_IR",
    type: "website",
    images: [
      {
        url: "/images/home/hero-main.webp",
        width: 1200,
        height: 630,
        alt: "محصولات دیجیتال و لپ‌تاپ‌های فروشگاه امیررضا",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "فروشگاه آنلاین امیررضا | مرجع تخصصی کالای دیجیتال",
    description:
      "خرید آنلاین لپ‌تاپ، گوشی، تبلت و کنسول بازی با گارانتی شرکتی و ارسال به سراسر ایران.",
    images: ["/images/home/hero-main.webp"],
  },
};

const categories = [
  {
    title: "لپ‌تاپ و کامپیوتر",
    description: "قدرتمندترین سیستم‌ها برای بازی و پردازش‌های سنگین",
    image: "/images/home/laptop.webp",
    href: "/products?category=laptop",
    icon: FaLaptop,
  },
  {
    title: "موبایل و گجت‌های هوشمند",
    description: "جدیدترین گوشی‌های پرچمدار و میان‌رده بازار",
    image: "/images/home/mobile.webp",
    href: "/products?category=mobile",
    icon: FaMobileScreenButton,
  },
  {
    title: "تبلت‌های حرفه‌ای",
    description: "مناسب طراحی، مطالعه و کارهای روزمره دیجیتال",
    image: "/images/home/tablet.webp",
    href: "/products?category=tablet",
    icon: FaTabletScreenButton,
  },
  {
    title: "کنسول و تجهیزات گیمینگ",
    description: "تجربه اوج هیجان بازی با نسل جدید کنسول‌ها",
    image: "/images/home/gaming.webp",
    href: "/products?category=console",
    icon: FaGamepad,
  },
];

const benefits = [
  { icon: FaShieldHalved, title: "ضمانت اصالت کالا", description: "۱۰۰٪ اورجینال با گارانتی معتبر" },
  { icon: FaTruckFast, title: "ارسال سریع", description: "تحویل مطمئن سفارش‌ها به سراسر کشور" },
  { icon: FaHeadset, title: "مشاوره تخصصی", description: "پشتیبانی حرفه‌ای در انتخاب محصول" },
  { icon: FaBolt, title: "خرید آسان و امن", description: "درگاهی امن و راحت برای سفارش" },
];

export default function Home() {
  return (
    <main dir="rtl" className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* ۱. بنر هیرو — ادغام عکس و متن با استفاده از Mask گرادینتی واقعی */}
      <section className="relative isolate overflow-hidden rounded-2xl border transition-colors duration-300 backdrop-blur-2xl
        border-violet-300/60 bg-white/35 shadow-[0_12px_40px_rgba(70,45,120,0.12),inset_0_1px_0_rgba(255,255,255,0.8)]
        in-[.dark]:border-violet-500/30 in-[.dark]:bg-[#100b20]/45 in-[.dark]:shadow-[0_16px_40px_rgba(0,0,0,0.4),0_0_28px_rgba(139,92,246,0.18),inset_0_1px_0_rgba(255,255,255,0.15)]"
      >
        {/* هاله‌ی نوری و گرادینت پس‌زمینه هماهنگ */}
        <div className="absolute -inset-1 -z-10 rounded-2xl blur-xl pointer-events-none transition-opacity duration-300
          bg-gradient-to-r from-violet-400/20 via-fuchsia-400/10 to-violet-400/20 opacity-80
          in-[.dark]:from-violet-600/25 in-[.dark]:via-fuchsia-600/15 in-[.dark]:to-violet-600/25 in-[.dark]:opacity-70" 
        />

        {/* خط نوری ظریف بالای کانتینر */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent"
        />

        {/* تصویر ریسپانسیو با ارتفاع متناسب با پایین‌تر آمدن متن */}
        <div 
          className="absolute top-0 left-0 w-full h-[400px] sm:h-[460px] lg:h-full lg:w-[65%] pointer-events-none z-0 overflow-hidden
            [mask-image:linear-gradient(to_bottom,black_40%,transparent_98%)]
            lg:[mask-image:linear-gradient(to_right,black_20%,transparent_98%)]"
        >
          <Image
            src="/images/home/hero-main.webp"
            alt="محصولات دیجیتال فروشگاه امیررضا"
            fill
            priority
            quality={85}
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="object-cover 
              object-top -translate-y-2
              lg:object-left lg:translate-y-0 lg:-translate-x-10"
          />
        </div>

        {/* محتوای متن و دکمه‌ها با فاصله مناسب */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 min-h-[560px] lg:min-h-[500px] items-center">
          <div className="lg:col-span-7 px-6 sm:px-10 pt-[260px] pb-12 sm:pt-[300px] sm:pb-14 lg:py-14 text-center lg:text-right">
            
            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors mb-5 backdrop-blur-md
              border border-violet-200 bg-violet-50 text-violet-700 shadow-sm
              in-[.dark]:border-violet-500/30 in-[.dark]:bg-violet-500/10 in-[.dark]:text-violet-100"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-600 in-[.dark]:bg-violet-500 animate-pulse" />
              مرجع تخصصی گجت‌ها و سیستم‌های پردازشی
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.35] tracking-tight transition-colors
              text-gray-900 drop-shadow-none
              in-[.dark]:text-white in-[.dark]:drop-shadow-[0_0_12px_rgba(255,255,255,0.15)]"
            >
              دنیای دیجیتال،
              <span className="block bg-gradient-to-l from-violet-700 via-purple-600 to-blue-600 bg-clip-text text-transparent in-[.dark]:from-violet-400 in-[.dark]:via-fuchsia-400 in-[.dark]:to-indigo-300 mt-1">
                در یک نگاه حرفه‌ای
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base leading-7 max-w-xl mx-auto lg:mx-0 transition-colors
              text-gray-600
              in-[.dark]:text-gray-300"
            >
              از لپ‌تاپ‌های قدرتمند و تبلت‌های کاربردی تا کنسول‌های بازی و گوشی‌های پرچمدار؛ همه را با بررسی دقیق، بهترین قیمت و گارانتی معتبر انتخاب کنید.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 w-full max-w-xs sm:max-w-none mx-auto lg:mx-0">
              <Link
                href="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white! text-sm font-bold shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all hover:-translate-y-0.5 text-center"
              >
                <span>مشاهده محصولات</span>
                <FaArrowLeft className="text-xs" />
              </Link>

              <Link
                href="/products?category=laptop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border backdrop-blur-md transition-all hover:-translate-y-0.5 text-sm font-bold text-center
                  border-violet-200 bg-white/80 text-gray-800 hover:bg-white
                  in-[.dark]:border-violet-500/30 in-[.dark]:bg-[#0d0922]/50 in-[.dark]:hover:bg-violet-600/20 in-[.dark]:text-gray-200"
              >
                <FaLaptop className="text-violet-600 in-[.dark]:text-violet-400" />
                <span>لپ‌تاپ‌های ویژه</span>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ۲. بخش مزایا */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {benefits.map(({ icon: Icon, title, description }, idx) => (
          <div
            key={idx}
            className="home-highlight flex items-center gap-3.5 p-4 rounded-xl border backdrop-blur-xl transition-all duration-300
              border-violet-500/20 bg-[#0d0922]/40 shadow-[0_0_15px_-5px_rgba(139,92,246,0.15)]
              in-[.light]:border-violet-100 in-[.light]:bg-white/50 in-[.light]:shadow-sm"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors
              bg-violet-500/15 text-violet-300 shadow-[0_0_10px_rgba(139,92,246,0.3)]
              in-[.light]:bg-violet-100/70 in-[.light]:text-violet-700 in-[.light]:shadow-none text-base"
            >
              <Icon />
            </span>
            <div className="min-w-0">
              <h3 className="truncate text-xs sm:text-sm font-bold text-white in-[.light]:text-gray-800">
                {title}
              </h3>
              <p className="mt-0.5 truncate text-[11px] sm:text-xs text-gray-400 in-[.light]:text-gray-500">
                {description}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* ۳. گرید دسته‌بندی‌ها */}
      <section className="home-section-surface relative isolate rounded-2xl p-4 sm:p-6 backdrop-blur-2xl transition-colors duration-300
        bg-[#080516]/10 border border-violet-500/30 shadow-[0_0_35px_-8px_rgba(139,92,246,0.35)]
        in-[.light]:bg-white/5 in-[.light]:border-violet-200 in-[.light]:shadow-[0_10px_30px_-5px_rgba(139,92,246,0.1)]"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-6 rounded-full bg-violet-600 in-[.light]:bg-violet-500 shadow-[0_0_12px_#a855f7]" />
            <h2 className="text-xl sm:text-2xl font-bold tracking-wide text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.2)] in-[.light]:text-gray-800 in-[.light]:drop-shadow-none">
              دسته‌بندی‌های اصلی
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-violet-400 hover:text-violet-300 in-[.light]:text-violet-600 in-[.light]:hover:text-violet-800 transition-colors"
          >
            <span>همه محصولات</span>
            <FaArrowLeft className="text-[10px]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map(({ title, description, image, href, icon: Icon }) => (
            <Link
              key={title}
              href={href}
              className="home-highlight group relative isolate h-72 overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-1 backdrop-blur-md
                border-violet-500/25 bg-[#0d0922]/45 shadow-[0_0_15px_-4px_rgba(139,92,246,0.2)] hover:border-violet-400 hover:shadow-[0_0_25px_-2px_rgba(168,85,247,0.45)]
                in-[.light]:border-violet-100 in-[.light]:bg-white/40 in-[.light]:shadow-[0_4px_12px_rgba(0,0,0,0.03)] in-[.light]:hover:border-violet-300 in-[.light]:hover:shadow-[0_8px_25px_rgba(139,92,246,0.15)]"
            >
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 z-10 pointer-events-none transition-colors duration-300
                in-[.dark]:bg-gradient-to-t in-[.dark]:from-[#070414] in-[.dark]:via-[#070414]/75 in-[.dark]:to-transparent" 
              />
              
              <div className="absolute inset-x-0 bottom-0 z-20 p-4 flex flex-col justify-end
                in-[.light]:bg-gradient-to-t in-[.light]:from-white/95 in-[.light]:via-white/75 in-[.light]:to-transparent in-[.light]:pt-10"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border text-xs
                    border-violet-400/30 bg-violet-600/30 text-violet-200
                    in-[.light]:border-violet-300 in-[.light]:bg-violet-100 in-[.light]:text-violet-700"
                  >
                    <Icon />
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white in-[.light]:text-gray-900">
                    {title}
                  </h3>
                </div>

                <p className="text-[11px] line-clamp-1 text-gray-300 in-[.light]:text-gray-600">
                  {description}
                </p>

                <div className="mt-2.5 flex items-center justify-between text-[11px] font-bold text-violet-300 in-[.light]:text-violet-600 group-hover:translate-x-[-2px] transition-transform">
                  <span>مشاهده دسته‌بندی</span>
                  <FaArrowLeft className="text-[9px]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ۴. کاروسل محصولات */}
      <section className="space-y-6">
        <Suspense fallback={<ProductCarouselSkeleton />}>
          <CarouselsSection />
        </Suspense>
      </section>

    </main>
  );
}
