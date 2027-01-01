"use client";

import { useQuery } from "@tanstack/react-query";
import HeaderUp from "./HeaderUp";
import HeaderDown from "./HeaderDown";

export default function Header() {
  // دریافت سشن کاربر از اندپوینت /api/auth/me بدون بلاک کردن رندرینگ استاتیک سرور
  const { data: session } = useQuery({
    queryKey: ["auth-session"],
    queryFn: async () => {
      try {
        const res = await fetch("/api/auth/me");
        if (!res.ok) return null;
        return await res.json();
      } catch (err) {
        return null;
      }
    },
    staleTime: 5 * 60 * 1000, // ۵ دقیقه کش در حافظه کلاینت
    refetchOnWindowFocus: false,
  });

  const userPhone = session?.user?.phone ?? null;
  const userId = session?.userId ?? session?.user?.id ?? null;
  const isAdmin = session?.isAdmin ?? session?.user?.role === "ADMIN" ?? false;

  return (
    <>
      <HeaderUp userPhone={userPhone} userId={userId} />
      <HeaderDown isAdmin={isAdmin} />
    </>
  );
}
