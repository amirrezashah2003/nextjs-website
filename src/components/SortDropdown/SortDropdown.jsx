"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useTransition } from "react";

export default function SortDropdown({ currentSort = "latest" }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const handleSortChange = (e) => {
    const value = e.target.value;
    const params = new URLSearchParams(searchParams.toString());
    
    if (value && value !== "latest") {
      params.set("sort", value);
    } else {
      params.delete("sort");
    }

    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <div className="flex items-center gap-2 bg-bg-secondary/20 backdrop-blur-xl border border-white/10 in-[.dark]:border-gray-800 rounded-xl p-1.5 transition-all">
      <span className="text-xs text-text-secondary px-2">مرتب‌سازی:</span>
      <select
        value={currentSort}
        disabled={isPending}
        onChange={handleSortChange}
        className="bg-transparent text-xs text-text-primary font-medium focus:outline-none cursor-pointer py-1 px-2 disabled:opacity-50"
      >
        <option value="latest" className="bg-bg-primary in-[.dark]:bg-gray-900 text-text-primary">جدیدترین</option>
        <option value="cheap" className="bg-bg-primary in-[.dark]:bg-gray-900 text-text-primary">ارزان‌ترین</option>
        <option value="expensive" className="bg-bg-primary in-[.dark]:bg-gray-900 text-text-primary">گران‌ترین</option>
      </select>
    </div>
  );
}
