// app/admin/layout.jsx

export const metadata = {
  title: "پنل مدیریت",
  description: "پنل مدیریت، بررسی سفارش‌ها، کاتالوگ محصولات و کاربران فروشگاه.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "none",
      "max-snippet": -1,
    },
  },
};

export default function AdminLayout({ children }) {
  return children;
}
