// app/cart/layout.jsx

export const metadata = {
  title: "سبد خرید",
  description: "مشاهده و مدیریت کالاهای موجود در سبد خرید، تغییر تعداد اقلام و تسویه‌حساب نهایی.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function CartLayout({ children }) {
  return children;
}
