"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { 
  FaFilter, 
  FaXmark, 
  FaRotateLeft, 
  FaLaptop, 
  FaMobileScreen, 
  FaTabletScreenButton, 
  FaGamepad 
} from "react-icons/fa6";

// ۴ دسته‌بندی اصلی
const MAIN_CATEGORIES = [
  { id: "laptop", label: "لپ‌تاپ‌ها", icon: FaLaptop },
  { id: "mobile", label: "موبایل‌ها", icon: FaMobileScreen },
  { id: "tablet", label: "تبلت‌ها", icon: FaTabletScreenButton },
  { id: "console", label: "کنسول‌ها", icon: FaGamepad },
];

// گزینه‌های اختصاصی لپ‌تاپ‌ها
const LAPTOP_BRANDS = [
  { id: "asus", label: "ایسوس (ASUS)" },
  { id: "lenovo", label: "لنوو (Lenovo)" },
  { id: "apple", label: "اپل (Apple)" },
  { id: "hp", label: "اچ‌پی (HP)" },
  { id: "msi", label: "ام‌اس‌آی (MSI)" },
];

const RAM_OPTIONS = ["8GB", "16GB", "24GB", "32GB", "64GB"];

const CPU_OPTIONS = [
  { id: "i7", label: "Intel Core i7" },
  { id: "i9", label: "Intel Core i9" },
  { id: "Ultra", label: "Intel Core Ultra" },
  { id: "Ryzen 7", label: "AMD Ryzen 7" },
  { id: "Ryzen 9", label: "AMD Ryzen 9" },
  { id: "M", label: "Apple Silicon (M-Series)" },
];

const GPU_OPTIONS = [
  "RTX 3050",
  "RTX 4050",
  "RTX 4060",
  "RTX 4070",
  "RTX 5060",
  "RTX 5070",
];

export default function FilterSidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentCategory = searchParams.get("category") || "";

  // خواندن مقادیر چندگزینه‌ای به‌صورت آرایه
  const selectedBrands = searchParams.get("brand")?.split(",").map((s) => s.trim()).filter(Boolean) || [];
  const selectedRams = searchParams.get("ram")?.split(",").map((s) => s.trim()).filter(Boolean) || [];
  const selectedCpus = searchParams.get("cpu")?.split(",").map((s) => s.trim()).filter(Boolean) || [];
  const selectedGpus = searchParams.get("gpu")?.split(",").map((s) => s.trim()).filter(Boolean) || [];

  // مدیریت انتخاب/حذف چندگزینه‌ای برای هر فیلتر
  const handleMultiToggle = (key, value) => {
    const currentList = searchParams.get(key)
      ? searchParams.get(key).split(",").map((s) => s.trim()).filter(Boolean)
      : [];

    let updatedList;
    if (currentList.includes(value)) {
      updatedList = currentList.filter((item) => item !== value);
    } else {
      updatedList = [...currentList, value];
    }

    const params = new URLSearchParams(searchParams.toString());
    params.set("page", "1"); // بازنشانی به صفحه اول با هر تغییر فیلتر

    if (updatedList.length > 0) {
      params.set(key, updatedList.join(","));
    } else {
      params.delete(key);
    }

    startTransition(() => {
      router.push(`/products?${params.toString()}`, { scroll: false });
    });
  };

  // انتخاب دسته‌بندی و پاک‌سازی زیرفیلترها
  const handleCategorySelect = (catId) => {
    const params = new URLSearchParams();
    if (catId) params.set("category", catId);
    params.set("page", "1");

    startTransition(() => {
      router.push(`/products?${params.toString()}`, { scroll: false });
    });
  };

  // پاک کردن تمام فیلترهای سخت‌افزاری جاری
  const handleClearAllFilters = () => {
    const params = new URLSearchParams();
    if (currentCategory) params.set("category", currentCategory);
    params.set("page", "1");

    startTransition(() => {
      router.push(`/products?${params.toString()}`, { scroll: false });
    });
  };

  const selectedCategoryObj = MAIN_CATEGORIES.find((c) => c.id === currentCategory);
  const hasActiveSubFilters =
    selectedBrands.length > 0 ||
    selectedRams.length > 0 ||
    selectedCpus.length > 0 ||
    selectedGpus.length > 0;

  return (
    <div
      className={`sticky top-24 z-20 self-start max-h-[calc(100vh-7rem)] overflow-y-auto overflow-x-hidden rounded-2xl p-5 backdrop-blur-xl bg-white/35 in-[.dark]:bg-[#100b20]/45 border border-white/60 in-[.dark]:border-white/10 shadow-[0_8px_28px_rgba(70,45,120,0.08),inset_0_1px_0_rgba(255,255,255,0.75)] in-[.dark]:shadow-[0_10px_30px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.12)] transition-opacity scrollbar-thin scrollbar-thumb-violet-500/30 hover:scrollbar-thumb-violet-500/50 ${
        isPending ? "opacity-60 pointer-events-none" : "opacity-100"
      }`}
    >
      <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />

      {/* سربرگ سایدبار */}
      <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/40 in-[.dark]:border-white/10">
        <div className="flex items-center gap-2 text-gray-800 in-[.dark]:text-gray-100 font-bold text-sm">
          <FaFilter className="text-violet-600 in-[.dark]:text-violet-400" />
          <span>فیلتر محصولات</span>
        </div>

        {currentCategory && (
          <button
            onClick={() => handleCategorySelect("")}
            className="text-[11px] text-violet-600 hover:text-violet-700 in-[.dark]:text-violet-400 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <FaRotateLeft size={11} />
            <span>همه دسته‌ها</span>
          </button>
        )}
      </div>

      {/* حالت اول: هنوز دسته‌بندی انتخاب نشده است */}
      {!currentCategory && (
        <div className="space-y-3">
          <p className="text-xs text-gray-600 in-[.dark]:text-gray-400 mb-2 font-medium">
            ابتدا دسته‌بندی مورد نظر را انتخاب کنید:
          </p>
          <div className="grid grid-cols-1 gap-2.5">
            {MAIN_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.id)}
                  className="w-full flex items-center justify-between p-3.5 rounded-xl border border-white/60 in-[.dark]:border-white/10 bg-white/45 in-[.dark]:bg-white/5 hover:border-violet-400 in-[.dark]:hover:border-violet-500/50 hover:bg-violet-500/10 transition-all cursor-pointer group text-right shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-violet-600/10 in-[.dark]:bg-violet-400/10 text-violet-600 in-[.dark]:text-violet-400 group-hover:scale-110 transition-transform">
                      <Icon size={16} />
                    </div>
                    <span className="text-xs font-semibold text-gray-800 in-[.dark]:text-gray-200">
                      {cat.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-gray-400 in-[.dark]:text-gray-500 group-hover:text-violet-500 transition-colors">
                    انتخاب ←
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* حالت دوم: دسته‌بندی انتخاب شده است */}
      {currentCategory && (
        <div className="space-y-5 text-xs">
          {/* نشانگر دسته انتخاب‌شده */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-violet-600/10 in-[.dark]:bg-violet-500/15 border border-violet-500/30">
            <div className="flex items-center gap-2 text-violet-700 in-[.dark]:text-violet-300 font-bold">
              {selectedCategoryObj && <selectedCategoryObj.icon size={15} />}
              <span>{selectedCategoryObj?.label}</span>
            </div>
            <button
              onClick={() => handleCategorySelect("")}
              className="text-gray-500 hover:text-rose-500 in-[.dark]:text-gray-400 in-[.dark]:hover:text-rose-400 p-1 cursor-pointer transition-colors"
              title="تغییر دسته"
            >
              <FaXmark size={14} />
            </button>
          </div>

          {/* دکمه پاک کردن فیلترهای اعمال شده در صورت وجود */}
          {hasActiveSubFilters && (
            <button
              onClick={handleClearAllFilters}
              className="w-full py-1.5 px-3 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-600 in-[.dark]:text-rose-400 hover:bg-rose-500/20 transition-all font-medium flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FaRotateLeft size={10} />
              <span>حذف تمام فیلترهای انتخابی</span>
            </button>
          )}

          {/* فیلترهای لپ‌تاپ */}
          {currentCategory === "laptop" && (
            <>
              {/* ۱. فیلتر برند (چند گزینه‌ای) */}
              <div>
                <h3 className="font-semibold text-gray-700 in-[.dark]:text-gray-300 mb-2.5">
                  برند سازنده
                </h3>
                <div className="space-y-1.5">
                  {LAPTOP_BRANDS.map((brand) => {
                    const isChecked = selectedBrands.includes(brand.id);
                    return (
                      <label
                        key={brand.id}
                        className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
                          isChecked
                            ? "bg-violet-500/15 in-[.dark]:bg-violet-500/20"
                            : "hover:bg-white/40 in-[.dark]:hover:bg-white/5"
                        }`}
                      >
                        <span className="text-gray-700 in-[.dark]:text-gray-200">
                          {brand.label}
                        </span>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleMultiToggle("brand", brand.id)}
                          className="rounded border-gray-300 text-violet-600 focus:ring-violet-500 w-4 h-4 cursor-pointer accent-violet-600"
                        />
                      </label>
                    );
                  })}
                </div>
              </div>

              <hr className="border-white/40 in-[.dark]:border-white/10" />

              {/* ۲. فیلتر چندگزینه‌ای رم (RAM) */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="font-semibold text-gray-700 in-[.dark]:text-gray-300">
                    حافظه رم (RAM)
                  </h3>
                  {selectedRams.length > 0 && (
                    <span className="text-[10px] text-violet-600 in-[.dark]:text-violet-400">
                      {selectedRams.length} مورد
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {RAM_OPTIONS.map((ram) => {
                    const isSelected = selectedRams.includes(ram);
                    return (
                      <button
                        key={ram}
                        type="button"
                        onClick={() => handleMultiToggle("ram", ram)}
                        className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all cursor-pointer text-[11px] ${
                          isSelected
                            ? "bg-violet-600 text-white border-violet-600 shadow-md shadow-violet-500/25 ring-1 ring-violet-400"
                            : "bg-white/40 in-[.dark]:bg-white/5 text-gray-700 in-[.dark]:text-gray-300 border-white/60 in-[.dark]:border-white/10 hover:border-violet-400 hover:bg-white/60 in-[.dark]:hover:bg-white/10"
                        }`}
                      >
                        {ram}
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="border-white/40 in-[.dark]:border-white/10" />

              {/* ۳. فیلتر چندگزینه‌ای پردازنده (CPU) */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="font-semibold text-gray-700 in-[.dark]:text-gray-300">
                    پردازنده (CPU)
                  </h3>
                  {selectedCpus.length > 0 && (
                    <span className="text-[10px] text-violet-600 in-[.dark]:text-violet-400">
                      {selectedCpus.length} مورد
                    </span>
                  )}
                </div>
                <div className="space-y-1.5">
                  {CPU_OPTIONS.map((cpu) => {
                    const isSelected = selectedCpus.includes(cpu.id);
                    return (
                      <button
                        key={cpu.id}
                        type="button"
                        onClick={() => handleMultiToggle("cpu", cpu.id)}
                        className={`w-full text-right p-2 rounded-lg border font-medium transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? "bg-violet-600 text-white border-violet-600 shadow-sm ring-1 ring-violet-400"
                            : "bg-white/40 in-[.dark]:bg-white/5 text-gray-700 in-[.dark]:text-gray-300 border-white/60 in-[.dark]:border-white/10 hover:border-violet-400 hover:bg-white/60 in-[.dark]:hover:bg-white/10"
                        }`}
                      >
                        <span>{cpu.label}</span>
                        {isSelected && <span className="font-bold">✓</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="border-white/40 in-[.dark]:border-white/10" />

              {/* ۴. فیلتر چندگزینه‌ای کارت گرافیک (GPU) */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="font-semibold text-gray-700 in-[.dark]:text-gray-300">
                    کارت گرافیک (GPU)
                  </h3>
                  {selectedGpus.length > 0 && (
                    <span className="text-[10px] text-violet-600 in-[.dark]:text-violet-400">
                      {selectedGpus.length} مورد
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {GPU_OPTIONS.map((gpu) => {
                    const isSelected = selectedGpus.includes(gpu);
                    return (
                      <button
                        key={gpu}
                        type="button"
                        onClick={() => handleMultiToggle("gpu", gpu)}
                        className={`py-1.5 px-2 rounded-lg border text-center font-medium transition-all cursor-pointer text-[11px] ${
                          isSelected
                            ? "bg-violet-600 text-white border-violet-600 shadow-sm ring-1 ring-violet-400"
                            : "bg-white/40 in-[.dark]:bg-white/5 text-gray-700 in-[.dark]:text-gray-300 border-white/60 in-[.dark]:border-white/10 hover:border-violet-400 hover:bg-white/60 in-[.dark]:hover:bg-white/10"
                        }`}
                      >
                        {gpu}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* در صورتی که دسته دیگری مثل موبایل/تبلت انتخاب شود */}
          {currentCategory !== "laptop" && (
            <p className="text-gray-500 in-[.dark]:text-gray-400 text-xs py-4 text-center">
              فیلترهای اختصاصی این دسته‌بندی به زودی اضافه خواهند شد.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
