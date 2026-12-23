"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  FaMagnifyingGlass,
  FaSpinner,
  FaXmark,
  FaArrowLeft,
} from "react-icons/fa6";
import { useDebounce } from "@/components/hooks/useDebounce";

function getDesktopResultsClass() {
  return [
    "absolute top-full right-0 left-0 z-[110] mt-2 overflow-hidden rounded-2xl",
    "border border-gray-200 in-[.dark]:border-gray-800",
    "bg-white/95 in-[.dark]:bg-gray-900/95 backdrop-blur-xl",
    "shadow-2xl",
  ].join(" ");
}

function getMobileFloatingPanelClass(isOpen) {
  const base = [
    "fixed left-1/2 -translate-x-1/2 w-[92%] max-w-[380px]",
    "bg-white/95 in-[.dark]:bg-gray-900/95 backdrop-blur-xl",
    "border border-gray-200 in-[.dark]:border-gray-800",
    "p-4 shadow-2xl rounded-2xl lg:hidden",
    "transition-all duration-300 origin-top z-[100]",
  ].join(" ");

  return isOpen
    ? `${base} top-[70px] opacity-100 scale-y-100 pointer-events-auto`
    : `${base} top-0 opacity-0 scale-y-0 pointer-events-none`;
}

function getMobileResultsClass() {
  return [
    "overflow-hidden rounded-2xl",
    "border border-gray-200 in-[.dark]:border-gray-700",
    "bg-white/95 in-[.dark]:bg-gray-900/95 backdrop-blur-xl",
    "shadow-2xl",
  ].join(" ");
}

function formatPrice(price) {
  try {
    const exactPrice = typeof price === "bigint" ? price : BigInt(price ?? 0);
    return `${new Intl.NumberFormat("fa-IR").format(exactPrice)} تومان`;
  } catch {
    return "قیمت نامشخص";
  }
}

function SearchResults({
  query,
  products = [],
  suggestions = [],
  isFetching,
  isError,
  mobile,
  onResultClick,
  onViewAll,
  onSuggestionClick,
}) {
  const trimmed = query.trim();
  const wrapperClass = mobile ? getMobileResultsClass() : getDesktopResultsClass();

  if (!trimmed) return null;

  return (
    <div className={wrapperClass}>
      {isFetching && (
        <div className="flex items-center justify-center gap-2 p-5 text-sm text-gray-500 in-[.dark]:text-gray-400">
          <FaSpinner className="h-4 w-4 animate-spin text-primary" />
          <span>در حال جستجو...</span>
        </div>
      )}

      {!isFetching && isError && (
        <div className="p-5 text-center text-sm text-red-500">
          خطا در دریافت نتایج جستجو
        </div>
      )}

      {!isFetching && !isError && (
        <>
          {/* محصولات پیشنهادی (به صورت افقی بالای پنل) */}
          {products.length > 0 && (
            <section className="p-3 sm:p-4 border-b border-gray-100 in-[.dark]:border-gray-800">
              <div className="mb-2.5 flex items-center justify-between">
                <h2 className="text-xs font-semibold text-gray-500 in-[.dark]:text-gray-400">
                  محصولات پیشنهادی
                </h2>
              </div>

              <div className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-1">
                {products.map((product) => (
                  <a
                    key={product.id}
                    href={`/product/${product.id}`}
                    onClick={onResultClick}
                    className="group flex w-[145px] shrink-0 flex-col rounded-xl border border-gray-200 bg-white/70 p-2 transition-all hover:border-primary/40 hover:bg-primary/5 in-[.dark]:border-gray-700 in-[.dark]:bg-gray-800/60 in-[.dark]:hover:bg-primary/10 sm:w-[160px]"
                  >
                    <div className="relative mb-2 h-24 w-full overflow-hidden rounded-lg bg-gray-100 in-[.dark]:bg-gray-800">
                      <Image
                        src={product.img || "/images/placeholder.png"}
                        alt={product.name || "محصول"}
                        fill
                        sizes="160px"
                        className="object-contain p-2 transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>

                    <p className="line-clamp-2 min-h-9 text-xs font-medium leading-5 text-gray-800 in-[.dark]:text-gray-200">
                      {product.name}
                    </p>

                    <p className="mt-2 text-xs font-bold text-primary">
                      {formatPrice(product.price)}
                    </p>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* پیشنهادهای متنی (زیر محصولات با لینک به /products?...) */}
          {suggestions.length > 0 && (
            <section className="p-3 sm:p-4">
              <h2 className="mb-2.5 text-xs font-semibold text-gray-500 in-[.dark]:text-gray-400">
                دسته‌ها و پیشنهادهای مرتبط
              </h2>

              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => onSuggestionClick(suggestion.href)}
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-50/80 px-3 py-2 text-xs text-gray-700 transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary in-[.dark]:border-gray-700 in-[.dark]:bg-gray-800/70 in-[.dark]:text-gray-200"
                  >
                    <FaMagnifyingGlass className="h-3 w-3 shrink-0 text-primary" />
                    <span>{suggestion.label}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {products.length === 0 && suggestions.length === 0 && (
            <div className="p-5 text-center text-sm text-gray-500 in-[.dark]:text-gray-400">
              محصول یا پیشنهادی برای «{trimmed}» پیدا نشد.
            </div>
          )}

          {/* مشاهده همه نتایج */}
          {(products.length > 0 || suggestions.length > 0) && (
            <button
              type="button"
              onClick={onViewAll}
              className="flex w-full items-center justify-center gap-2 border-t border-gray-100 bg-gray-50/80 px-4 py-3 text-xs font-medium text-primary transition-colors hover:bg-primary/5 in-[.dark]:border-gray-800 in-[.dark]:bg-gray-800/60 in-[.dark]:hover:bg-primary/10"
            >
              <span>مشاهده همه نتایج برای «{trimmed}»</span>
              <FaArrowLeft className="h-3 w-3" />
            </button>
          )}
        </>
      )}
    </div>
  );
}

function DesktopSearch({ query, setQuery }) {
  return (
    <div className="relative flex w-full items-center">
      <FaMagnifyingGlass className="pointer-events-none absolute right-3.5 h-4 w-4 text-gray-400" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="جستجوی محصولات، برندها و دسته‌ها..."
        className="w-full rounded-xl border border-gray-200 bg-bg-secondary py-2.5 pr-10 pl-10 text-sm text-gray-800 shadow-inner transition-all placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 in-[.dark]:border-gray-700/80 in-[.dark]:text-gray-200 [&::-webkit-search-cancel-button]:appearance-none"
        autoComplete="off"
      />
      {query && (
        <button
          type="button"
          onClick={() => setQuery("")}
          className="absolute left-3 text-gray-400 transition-colors hover:text-gray-600 in-[.dark]:hover:text-gray-200"
          aria-label="پاک کردن"
        >
          <FaXmark className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

function MobileSearchTrigger({ isOpen, onToggle, buttonRef }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onToggle}
      className="rounded-xl bg-bg-secondary p-2.5 text-gray-600 transition-colors hover:bg-gray-200 in-[.dark]:text-gray-300 in-[.dark]:hover:bg-gray-700 lg:hidden"
      aria-label="جستجو"
      aria-expanded={isOpen}
    >
      <FaMagnifyingGlass className="h-4 w-4" />
    </button>
  );
}

export default function SearchBox() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDesktopFocused, setIsDesktopFocused] = useState(false);

  const router = useRouter();

  const desktopContainerRef = useRef(null);
  const mobileContainerRef = useRef(null);
  const mobileButtonRef = useRef(null);
  const mobileInputRef = useRef(null);

  const debounced = useDebounce(searchQuery.trim(), 400);
  const normalizedQuery = useMemo(() => debounced.toLowerCase(), [debounced]);

  const enabled = normalizedQuery.length >= 2;

  const { data, isFetching, isError } = useQuery({
    queryKey: ["search-preview", normalizedQuery],
    queryFn: async ({ signal }) => {
      const res = await axios.get("/api/products/search", {
        params: { q: normalizedQuery, limit: 6 },
        signal,
      });

      return {
        products: Array.isArray(res.data?.products) ? res.data.products : [],
        suggestions: Array.isArray(res.data?.suggestions) ? res.data.suggestions : [],
      };
    },
    enabled,
    staleTime: 2 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: 1,
  });

  const products = data?.products || [];
  const suggestions = data?.suggestions || [];

  const showDesktopResults = isDesktopFocused && enabled;
  const showMobileResults = isMobileOpen && enabled;

  useEffect(() => {
    function outsideHandler(e) {
      const clickedDesktop = desktopContainerRef.current?.contains(e.target);
      const clickedMobileContainer = mobileContainerRef.current?.contains(e.target);
      const clickedMobileButton = mobileButtonRef.current?.contains(e.target);

      if (!clickedDesktop) setIsDesktopFocused(false);
      if (!clickedMobileContainer && !clickedMobileButton) setIsMobileOpen(false);
    }

    function escHandler(e) {
      if (e.key === "Escape") {
        setIsDesktopFocused(false);
        setIsMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", outsideHandler);
    document.addEventListener("keydown", escHandler);

    return () => {
      document.removeEventListener("mousedown", outsideHandler);
      document.removeEventListener("keydown", escHandler);
    };
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;
    const timer = setTimeout(() => {
      mobileInputRef.current?.focus();
    }, 150);
    return () => clearTimeout(timer);
  }, [isMobileOpen]);

  function submitHandler(e) {
    e?.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;

    setIsDesktopFocused(false);
    setIsMobileOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  function onResultClick() {
    setIsDesktopFocused(false);
    setIsMobileOpen(false);
  }

  function onSuggestionClick(href) {
    setIsDesktopFocused(false);
    setIsMobileOpen(false);
    router.push(href);
  }

  return (
    <>
      <div
        ref={desktopContainerRef}
        onFocusCapture={() => setIsDesktopFocused(true)}
        className="relative hidden max-w-md flex-1 lg:block"
      >
        <form onSubmit={submitHandler}>
          <DesktopSearch
            query={searchQuery}
            setQuery={(value) => {
              setSearchQuery(value);
              setIsDesktopFocused(true);
            }}
          />
        </form>

        {showDesktopResults && (
          <SearchResults
            query={searchQuery}
            products={products}
            suggestions={suggestions}
            isFetching={isFetching}
            isError={isError}
            onResultCardClick={onResultClick}
            onViewAll={submitHandler}
            onSuggestionClick={onSuggestionClick}
            mobile={false}
          />
        )}
      </div>

      <MobileSearchTrigger
        isOpen={isMobileOpen}
        onToggle={() => setIsMobileOpen((prev) => !prev)}
        buttonRef={mobileButtonRef}
      />

      <div ref={mobileContainerRef} className="lg:hidden">
        <div className={getMobileFloatingPanelClass(isMobileOpen)}>
          <form onSubmit={submitHandler}>
            <div className="relative flex items-center">
              <FaMagnifyingGlass className="pointer-events-none absolute right-4 h-5 w-5 text-gray-400" />
              <input
                ref={mobileInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجوی محصولات..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pr-12 pl-12 text-base text-gray-800 shadow-inner placeholder:text-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 in-[.dark]:border-gray-700 in-[.dark]:bg-gray-800 in-[.dark]:text-gray-200"
                autoComplete="off"
              />
              <button
                type="button"
                onClick={() => setIsMobileOpen(false)}
                className="absolute left-3 p-1 text-gray-400 transition-colors hover:text-gray-600 in-[.dark]:hover:text-gray-200"
              >
                <FaXmark className="h-5 w-5" />
              </button>
            </div>
          </form>
        </div>

        {showMobileResults && (
          <div
            className="fixed left-1/2 z-[101] w-[92%] max-w-[380px] -translate-x-1/2"
            style={{ top: "calc(70px + 78px)" }}
          >
            <SearchResults
              query={searchQuery}
              products={products}
              suggestions={suggestions}
              isFetching={isFetching}
              isError={isError}
              onResultClick={onResultClick}
              onViewAll={submitHandler}
              onSuggestionClick={onSuggestionClick}
              mobile
            />
          </div>
        )}
      </div>
    </>
  );
}
