// app/auth/layout.jsx

export const metadata = {
  title: "ورود یا ثبت‌نام",
  description: "ورود امن به حساب کاربری از طریق کد تأیید یکبار مصرف پیامکی (OTP).",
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

export default function AuthLayout({ children }) {
  return children;
}
