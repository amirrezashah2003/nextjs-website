"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FaArrowDownWideShort, FaCheck } from "react-icons/fa6";

const sortOptions = [
  { id: "latest", label: "جدیدترین" },
  { id: "cheapest", label: "ارزان‌ترین" },
  { id: "expensive", label: "گران‌ترین" },
];

export default function SortBar({ activeSort = "latest" }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleSortChange = (sortId) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", sortId);

    if (params.has("page")) {
      params.set("page", "1");
    }

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-white/60 bg-white/35 p-3.5 backdrop-blur-xl shadow-[0_8px_28px_rgba(70,45,120,0.08)] in-[.dark]:border-white/10 in-[.dark]:bg-[#100b20]/45 in-[.dark]:shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
      {/* خط درخشان شیشه‌ای بالای کادر */}
      <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />

      {/* بخش سمت راست: برچسب مرتب‌سازی */}
      <div className="flex items-center gap-2 px-2 text-xs font-semibold text-gray-700 in-[.dark]:text-gray-300 shrink-0">
        <FaArrowDownWideShort className="text-violet-600 in-[.dark]:text-violet-400 text-sm" />
        <span>مرتب‌سازی بر اساس:</span>
      </div>

      {/* بخش سمت چپ: سه آیتم مرتب‌سازی با چینش به سمت چپ و توزیع مناسب */}
      <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-2.5 flex-1">
        {sortOptions.map((option) => {
          const isActive = activeSort === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => handleSortChange(option.id)}
              className={`relative inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-violet-600 text-white shadow-md shadow-violet-600/25 border border-violet-500/30"
                  : "bg-white/50 text-gray-700 hover:bg-violet-500/10 hover:text-violet-600 in-[.dark]:bg-white/5 in-[.dark]:text-gray-300 in-[.dark]:hover:bg-violet-400/15 in-[.dark]:hover:text-violet-300 border border-transparent"
              }`}
            >
              {isActive && <FaCheck className="text-[10px]" />}
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
