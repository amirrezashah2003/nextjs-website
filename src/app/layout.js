import MainLayout from "@/components/MainLayout";
import { ThemeProvider as NextThemeProvider } from "next-themes";
import QueryProvider from "./QueryProvider";
import { Toaster } from "react-hot-toast";
import "./globals.css";

// تنظیمات متادیتا کاملاً سئو محور و استاندارد موتورهای جستجو
export const metadata = {
  // آدرس دامنه اصلی سایت (در صورت وجود دامنه واقعی، آدرس را تغییر دهید)
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://amirreza2003.ir"),

  // ساختار هوشمند عنوان صفحات
  title: {
    default: "فروشگاه امیررضا | مرجع تخصصی خرید لپ‌تاپ، گوشی، تبلت و کنسول بازی",
    template: "%s | فروشگاه دیجیتال امیررضا",
  },

  // توضیحات جامع سئو
  description:
    "مرجع تخصصی نقد، بررسی و خرید آنلاین انواع کالای دیجیتال اعم از لپ‌تاپ‌های گیمینگ و مهندسی، گوشی‌های هوشمند، تبلت و کنسول‌های بازی با ضمانت اصالت کالا و ارسال سریع.",

  // کلمات کلیدی هدفمند
  keywords: [
    "خرید لپ تاپ",
    "قیمت لپ تاپ گیمینگ",
    "خرید گوشی هوشمند",
    "قیمت تبلت",
    "خرید پلی استیشن 5",
    "خرید ایکس باکس",
    "کالای دیجیتال با ضمانت",
    "لپ تاپ ایسوس",
    "مک بوک",
  ],

  authors: [{ name: "فروشگاه دیجیتال امیر", url: "https://amirshop.ir" }],
  creator: "Amir",
  publisher: "فروشگاه امیر",

  // هدایت ربات‌های گوگل
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // آیکون‌ها و فاوآیکون
  icons: {
    icon: "/logo/amir-logo.png",
    shortcut: "/logo/amir-logo.png",
    apple: "/logo/amir-logo.png",
  },

  // بهینه‌سازی پیش‌نمایش در پیام‌رسان‌ها (تلگرام، واتساپ، ایتا و ...)
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: "/",
    siteName: "فروشگاه دیجیتال امیر",
    title: "فروشگاه دیجیتال امیر | خرید لپ‌تاپ، گوشی، تبلت و کنسول بازی",
    description:
      "بهترین قیمت انواع لپ‌تاپ گیمینگ، گوشی موبایل، تبلت و کنسول‌های بازی با گارانتی معتبر و پشتیبانی ۲۴/۷.",
    images: [
      {
        url: "/images/hero-main-(2).webp",
        width: 1200,
        height: 630,
        alt: "فروشگاه آنلاین کالای دیجیتال امیر",
      },
    ],
  },

  // بهینه‌سازی کارت‌های توییتر / X
  twitter: {
    card: "summary_large_image",
    title: "فروشگاه دیجیتال امیر",
    description: "مرجع تخصصی خرید آنلاین لپ‌تاپ، موبایل، تبلت و کنسول بازی با ضمانت معتبر.",
    images: ["/images/hero-main-(2).webp"],
  },

  // فرمت خودکار تشخیص شماره و اطلاعات تماس
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

// تنظیمات بهینه نمایشگر و رنگ تولبار متناسب با تم پروژه
export const viewport = {
  themeColor: "#0f0728", // رنگ متناسب با پالت تیره و بنفش شیشه‌ای پروژه
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fa-IR"
      dir="rtl"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col justify-between">
        <QueryProvider>
          <NextThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
            disableTransitionOnChange
          >
            <Toaster
              position="top-center"
              reverseOrder={false}
              gutter={10}
              toastOptions={{
                duration: 3500,
                style: {
                  background: "var(--toast-bg)",
                  color: "var(--toast-text)",
                  border: "1px solid var(--toast-border)",
                  borderRadius: "16px",
                  direction: "rtl",
                  fontFamily: "Vazirmatn, sans-serif",
                  boxShadow: "0 14px 40px rgba(20, 12, 40, 0.18)",
                },
              }}
            />
            <MainLayout>{children}</MainLayout>
          </NextThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
