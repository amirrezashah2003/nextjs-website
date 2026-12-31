// app/profile/layout.jsx

export const metadata = {
  title: "پنل کاربری و پروفایل",
  description: "مدیریت اطلاعات کاربری، تاریخچه سفارش‌ها و آدرس‌های تحویل کالا",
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

export default function ProfileLayout({ children }) {
  return children;
}
