// localhost:3000/about
// SSG
import React from "react";
import AboutGallery from "@/components/AboutGallery/AboutGallery";
import {
  FaCode,
  FaServer,
  FaDatabase,
  FaShieldAlt,
  FaBolt,
  FaLaptopCode,
  FaCheckCircle,
  FaLayerGroup,
  FaRocket,
  FaShoppingCart,
  FaUserShield,
  FaLightbulb,
} from "react-icons/fa";


export const dynamic = "force-static";

// متاتگ‌های سئو برای پرسونال برندینگ
export const metadata = {
  title: "امیررضا شاه محمدی | توسعه‌دهنده فول‌استک و مهندس نرم افزار",
  description:
    "صفحه رسمی و بیوگرافی امیررضا شاه محمدی (Amirreza Shahmohammadi)، توسعه‌دهنده فول‌استک مسلط به Next.js، React، NestJS، دیتابیس PostgreSQL و Prisma. مشاهده سوابق، پروژه‌ها و مهارت‌های تخصصی.",
  keywords: [
    "امیررضا شاه محمدی",
    "امیررضا شاهمحمدی",
    "امیر رضا شاه محمدی",
    "Amirreza Shahmohammadi",
    "Amir Reza Shahmohammadi",
    "امیررضا برنامه نویس",
    "توسعه دهنده فول استک",
    "برنامه نویس Next.js",
    "برنامه نویس React",
    "رزومه امیررضا شاه محمدی",
    "مهندس نرم‌افزار",
  ],
  authors: [{ name: "امیررضا شاه محمدی", url: "https://github.com/amirrezashah2003" }],
  creator: "امیررضا شاه محمدی",
  alternates: {
    canonical: "https://amirreza2003.ir/about",
  },
  openGraph: {
    title: "امیررضا شاه محمدی | توسعه‌دهنده فول‌استک و وب",
    description:
      "روایت فنی، مهارت‌ها و معماری سامانه فروشگاهی دیجیتال توسعه‌داده‌شده توسط امیررضا شاه محمدی با Next.js و PostgreSQL.",
    url: "https://amirreza2003.ir/about",
    type: "profile",
    locale: "fa_IR",
    images: [
      {
        url: "https://amirreza2003.ir/images/profile1.jpeg",
        width: 800,
        height: 800,
        alt: "امیررضا شاه محمدی - Amirreza Shahmohammadi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "امیررضا شاه محمدی | Full-Stack Developer",
    description:
      "رزومه و معرفی امیررضا شاه محمدی، طراح و سازنده وبسایت‌های مدرن و مقیاس‌پذیر بر پایه Next.js.",
    images: ["https://amirreza2003.ir/images/profile1.jpeg"],
  },
};

const glassCard =
  "border border-white/60 bg-white/55 shadow-[0_12px_40px_-18px_rgba(30,20,70,0.22)] backdrop-blur-xl " +
  "in-[.dark]:border-white/10 in-[.dark]:bg-[#100b20]/55 " +
  "in-[.dark]:shadow-[0_12px_40px_-18px_rgba(0,0,0,0.7)]";

const mutedText = "text-gray-600 in-[.dark]:text-gray-300";
const subtleText = "text-gray-500 in-[.dark]:text-gray-400";

const skills = [
  {
    title: "Next.js (App Router)",
    desc: "SSR, SSG, Route Handlers, Middleware",
    icon: <FaRocket />,
  },
  {
    title: "React و مدیریت وضعیت",
    desc: "React Query (TanStack)، Context و Custom Hooks",
    icon: <FaCode />,
  },
  {
    title: "استایل و رابط کاربری",
    desc: "Tailwind CSS v4, Bootstrap طراحی واکنش‌گرا و CSS Variables",
    icon: <FaLayerGroup />,
  },
  {
    title: "پایگاه داده و بک‌اند",
    desc: "PostgreSQL, SQLite, MongoDB, Prisma، طراحی API و JWT Auth",
    icon: <FaDatabase />,
  },
  {
    title: "JavaScript و اکوسیستم",
    desc: "ES6+، Axios، Swiper.js و Next-Themes",
    icon: <FaServer />,
  },
  {
    title: "امنیت و کارایی",
    desc: "Edge Runtime، کوکی‌های HTTP-only و رفع مشکلات Hydration",
    icon: <FaShieldAlt />,
  },
];

const projectFeatures = [
  {
    title: "مدیریت داده‌ها و پایگاه داده",
    desc: "مهاجرت از SQLite به PostgreSQL با استفاده از Prisma و اسکریپت‌های Seed سفارشی برای پایداری و سازمان‌دهی مدل‌های داده.",
  },
  {
    title: "احراز هویت امن (OTP و JWT)",
    desc: "پیاده‌سازی ورود پیامکی امن، کوکی‌های HTTP-only و اعتبارسنجی در سطح Edge با کتابخانه jose در Middleware.",
  },
  {
    title: "سبد خرید هوشمند",
    desc: "نگهداری سبد خرید مهمان در LocalStorage و ادغام خودکار آن با دیتابیس پس از ورود کاربر، با استفاده از تراکنش‌های Prisma.",
  },
  {
    title: "کارایی و بهینه‌سازی رندر",
    desc: "استفاده از TanStack React Query برای کش‌کردن درخواست‌ها، پیش‌بارگذاری داده‌ها و رفع ناسازگاری‌های SSR و Client Hydration.",
  },
  {
    title: "طراحی واکنش‌گرا و تم روشن/تاریک",
    desc: "پشتیبانی از تم‌های روشن و تاریک با next-themes، متغیرهای CSS سفارشی و ساختار واکنش‌گرا بر پایه Tailwind CSS v4.",
  },
  {
    title: "پنل مدیریت و کنترل دسترسی",
    desc: "پنل ادمین اختصاصی برای مدیریت محصولات و کاربران، تفکیک نقش‌ها و اعتبارسنجی امن مسیرها در سمت سرور.",
  },
];

const productFeatures = [
  {
    title: "احراز هویت امن با OTP",
    desc: "ورود با رمز یک‌بارمصرف، مدیریت نشست با JWT و کوکی‌های httpOnly و خروج ایمن در سمت سرور.",
    icon: <FaUserShield />,
  },
  {
    title: "محافظت از مسیرهای حساس",
    desc: "اعتبارسنجی JWT و بررسی نقش ادمین در Middleware با استفاده از کتابخانه سازگار با Edge یعنی jose.",
    icon: <FaShieldAlt />,
  },
  {
    title: "سبد خرید ترکیبی",
    desc: "نگهداری سبد مهمان در LocalStorage و ادغام خودکار آن با دیتابیس پس از ورود کاربر.",
    icon: <FaShoppingCart />,
  },
  {
    title: "پنل مدیریت اختصاصی",
    desc: "مدیریت محصولات و کاربران با تفکیک نقش‌ها، تب‌های پویا و اتصال به APIهای اختصاصی.",
    icon: <FaLaptopCode />,
  },
];

const reasons = [
  {
    title: "نگرش محصولی",
    desc: "از نیاز کاربر شروع می‌کنم، نه از کتابخانه.",
  },
  {
    title: "تصمیم‌های فنی دلیل‌دار",
    desc: "هر انتخاب بر اساس نیاز واقعی و قابل توضیح بوده است، نه صرفاً مد روز.",
  },
  {
    title: "توجه به جزئیات",
    desc: "به مدیریت خطا، هماهنگی داده، امنیت مسیرها و ناسازگاری Hydration توجه می‌کنم.",
  },
  {
    title: "کد قابل تحویل به تیم",
    desc: "ساختاری تمیز، هوک‌های قابل‌استفاده‌مجدد و الگوهای یکدست می‌سازم.",
  },
];

function SectionTitle({ icon, children, className = "" }) {
  return (
    <h2
      className={`flex items-center gap-3 text-xl font-bold sm:text-2xl ${className}`}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary">
        {icon}
      </span>
      <span>{children}</span>
    </h2>
  );
}

function CheckFeature({ title, desc }) {
  return (
    <div className="flex items-start gap-3">
      <FaCheckCircle className="mt-1 shrink-0 text-green-500" />
      <div className="space-y-1">
        <h3 className="font-semibold">{title}</h3>
        <p className={`text-sm leading-7 ${mutedText}`}>{desc}</p>
      </div>
    </div>
  );
}

export default function AboutPage() {
  // ساختار داده Person با URLهای کامل برای گراف دانش گوگل
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "امیررضا شاه محمدی",
    alternateName: ["Amirreza Shahmohammadi", "امیررضا شاهمحمدی"],
    jobTitle: "Full-Stack Web Developer",
    url: "https://amirreza2003.ir/about",
    description:
      "توسعه‌دهنده فول‌استک مسلط به اکوسیستم مدرن جاوااسکریپت، Next.js، React، NestJS و پایگاه‌های داده PostgreSQL و Prisma.",
    image: "https://amirreza2003.ir/images/profile1.jpeg",
    sameAs: [
      "https://github.com/amirrezashah2003",
      "https://amirreza2003.ir",
    ],
    knowsAbout: [
      "Next.js",
      "React",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Full-Stack Development",
      "Web Architecture",
    ],
  };

  return (
    <main className="relative isolate min-h-screen overflow-hidden px-4 py-10 text-gray-900 transition-colors duration-300 sm:px-6 sm:py-14 lg:px-8 in-[.dark]:text-gray-100">
      {/* تزریق اسکریپت Schema.org Person برای گوگل */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* هاله‌های نوری پس‌زمینه */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-32 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl in-[.dark]:bg-primary/15" />
        <div className="absolute -left-36 top-[42rem] h-80 w-80 rounded-full bg-fuchsia-400/10 blur-3xl in-[.dark]:bg-fuchsia-500/10" />
        <div className="absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-violet-400/10 blur-3xl in-[.dark]:bg-violet-500/10" />
      </div>

      <div className="mx-auto max-w-5xl space-y-8 sm:space-y-10">
        {/* معرفی اصلی */}
        <section className="space-y-8 text-center sm:space-y-10">
          <div className={`space-y-5 rounded-[2rem] px-5 py-8 sm:px-10 sm:py-10 ${glassCard}`}>
            <AboutGallery />

            {/* تیتر یکتا (H1) */}
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              امیررضا شاه محمدی |{" "}
              <span className="bg-gradient-to-l from-primary to-fuchsia-500 bg-clip-text text-transparent">
                توسعه‌دهنده فول‌استک
              </span>
            </h1>

            <p className={`mx-auto max-w-3xl text-base leading-8 sm:text-lg ${mutedText}`}>
              سلام، من <strong className="font-bold text-primary">امیررضا شاه محمدی</strong>{" "}
              هستم؛ توسعه‌دهنده فول‌استک و سازنده سامانه‌های وب مقیاس‌پذیر.
              تمرکز من فقط بر اجرای طرح‌ها نیست؛ روی مهندسی یک محصول کامل است:
              مسیر کاربر، ساختار داده، سرعت نمایش، امنیت مسیرهای حساس و تجربه‌ای
              که در موبایل و دسکتاپ یکسان و روان بماند.
            </p>

            <p className={`mx-auto max-w-3xl text-sm leading-8 sm:text-base ${subtleText}`}>
              در این پروژه، یک فروشگاه اینترنتی واقعی را از صفر ساخته‌ام؛ از
              معماری پایه و سیستم طراحی گرفته (UI/UX) تا لایه داده، احراز هویت، سبد خرید
              ترکیبی مهمان و کاربر و پنل مدیریت. این وبسایت کامپوننت‌محور و کاملاً اصولی پیاده‌سازی شده طوری که از کدهای تکراری استفاده نشده و مدیریت پروژه را آسان می‌سازد. <br />
              این وبسایت از هر دو تم تاریک و روشن پشتیبانی می‌کند و نحوه تعریف رنگ‌ها طوری منظم مدیریت شده که با چند متغیر کلی، پالت رنگی وب‌سایت قابل سفارشی‌سازی است. دیزاین وبسایت بر پایه اصول رابط کاربری شیشه‌ای (Glassmorphism) طراحی شده است. <br />
              کل معماری پروژه بر پایه فریم‌ورک Next.js و پایگاه داده PostgreSQL توسعه داده شده است.
            </p>
            <p className={`mx-auto max-w-3xl text-sm leading-8 sm:text-base ${subtleText}`}>
              <b>فناوری‌ها و ابزارهای مورد استفاده در پروژه: </b>
              PostgreSQL, Prisma, Tailwind CSS v4, TanStack React Query, Axios, React Hot Toast, React Icons, Swiper
            </p>

            <p className={`mx-auto max-w-3xl text-sm leading-8 sm:text-base ${subtleText}`}>
              برای مشاهده کدها و پروژه‌های دیگر، به{" "}
              <a
                className="mx-1 inline-flex font-bold text-primary! hover:underline!"
                href="https://github.com/amirrezashah2003"
                target="_blank"
                rel="noreferrer"
              >
                پروفایل گیت‌هاب من (Amirreza Shahmohammadi)
              </a>{" "}
              سر بزنید.
            </p>
          </div>
        </section>

        {/* مهارت‌ها */}
        <section className={`space-y-6 rounded-[2rem] p-5 sm:p-8 ${glassCard}`}>
          <SectionTitle icon={<FaLaptopCode />}>
            مهارت‌ها و فناوری‌های تخصصی
          </SectionTitle>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {skills.map((skill) => (
              <article
                key={skill.title}
                className={`group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_16px_35px_-20px_rgba(124,58,237,0.4)] ${glassCard}`}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/15 bg-primary/10 text-2xl text-primary transition group-hover:scale-105">
                  {skill.icon}
                </div>
                <h3 className="mb-2 font-bold">{skill.title}</h3>
                <p className={`text-sm leading-6 ${mutedText}`}>{skill.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* معماری پروژه */}
        <section className={`space-y-6 rounded-[2rem] p-5 sm:p-8 ${glassCard}`}>
          <div className="space-y-4">
            <SectionTitle icon={<FaBolt />}>
              معماری و قابلیت‌های سامانه
            </SectionTitle>
            <p className={`text-sm leading-8 sm:text-base ${mutedText}`}>
              این وب‌سایت یک فروشگاه اینترنتی برای عرضه و مدیریت محصولات
              دیجیتال است که با هدف ساخت تجربه‌ای روان، قابل‌اعتماد و
              توسعه‌پذیر طراحی شده است. تمرکز من فقط بر نمایش صفحات نبوده؛
              تلاش کرده‌ام مسیر کامل کاربر، از پیدا کردن محصول و بررسی جزئیات آن
              تا ورود، مدیریت سبد خرید و ثبت اطلاعات حساب کاربری، منسجم و
              کاربردی باشد.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 border-t border-gray-200/70 pt-6 sm:grid-cols-2 in-[.dark]:border-white/10">
            {projectFeatures.map((feature) => (
              <CheckFeature
                key={feature.title}
                title={feature.title}
                desc={feature.desc}
              />
            ))}
          </div>
        </section>

        {/* قابلیت‌های محصول */}
        <section className={`space-y-6 rounded-[2rem] p-5 sm:p-8 ${glassCard}`}>
          <SectionTitle icon={<FaShoppingCart />}>
            قابلیت‌های کلیدی محصول
          </SectionTitle>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {productFeatures.map((feature) => (
              <article
                key={feature.title}
                className={`rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/30 ${glassCard}`}
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-xl text-primary">
                  {feature.icon}
                </div>
                <h3 className="mb-2 font-bold">{feature.title}</h3>
                <p className={`text-xs leading-6 ${mutedText}`}>{feature.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* چرا من؟ */}
        <section className={`space-y-6 rounded-[2rem] p-5 sm:p-8 ${glassCard}`}>
          <SectionTitle icon={<FaLightbulb />}>چرا من؟</SectionTitle>

          <p className={`text-sm leading-8 sm:text-base ${mutedText}`}>
            اگر به‌دنبال کسی هستید که فقط صفحات زیبا نسازد، بلکه مسئول معماری،
            کیفیت و رفتار واقعی محصول باشد، این پروژه گویای همه چیز است...
          </p>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {reasons.map((reason) => (
              <div key={reason.title} className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-green-500" />
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold">{reason.title}</h3>
                  <p className={`text-xs leading-6 ${mutedText}`}>
                    {reason.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p
            className={`border-t border-gray-200/70 pt-5 text-sm leading-8 ${mutedText} in-[.dark]:border-white/10`}
          >
            در صورتی که مایل به همکاری با بنده بودید، راه‌های ارتباطی در فوتر وب‌سایت قرار گرفته است. 🙂👇
          </p>
        </section>
      </div>
    </main>
  );
}
