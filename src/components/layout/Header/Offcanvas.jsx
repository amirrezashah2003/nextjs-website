"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { IoCloseOutline } from "react-icons/io5";

export default function Offcanvas({ isOpen, onClose, children }) {
  const subscribe = () => () => {};
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isAnimating, setIsAnimating] = useState(false);

  // کنترل انیمیشن ورود و خروج نرم از راست به چپ
  useEffect(() => {
    if (isOpen) {
      // تاخیر کوچک برای اعمال ترنزیشن ورود در اولین فریم
      const timer = setTimeout(() => {
        setIsRendered(true);
        setIsAnimating(true);
      }, 10);
      return () => clearTimeout(timer);
    } else {
      // صبر برای تمام شدن انیمیشن خروج (۳۰۰ میلی‌ثانیه) قبل از حذف از دام
      const timer = setTimeout(() => {
        setIsAnimating(false);
        setIsRendered(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // بستن منو با دکمه Esc و قفل کردن اسکرول بدنه صفحه در زمان باز بودن
  useEffect(() => {
    if (!isOpen) return;

    const escHandler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", escHandler);

    // جلوگیری از اسکرول خوردن صفحه پشت منو
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", escHandler);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  // تا زمانی که در کلاینت لود نشده یا رندر تمام نشده، چیزی در DOM قرار نمی‌گیرد
  if (!mounted || !isRendered) return null;

  // با استفاده از createPortal محتوا به انتهای body فرستاده می‌شود
  return createPortal(
    <div className="fixed inset-0 z-50 overflow-hidden select-none pointer-events-none">
      {/* لایه بیرونی برای تشخیص کلیک خارج از منو در ابعاد تبلت/دسکتاپ */}
      <div
        onClick={onClose}
        className={`fixed inset-0 pointer-events-auto transition-opacity duration-300 ${
          isAnimating ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* ۲. بدنه دراور با انیمیشن اسلاید از راست به چپ */}
      <div
        className={`fixed top-0 right-0 h-full max-w-full sm:max-w-sm w-full bg-bg-secondary/20 in-[.dark]:bg-bg-secondary/30 backdrop-blur-xl border-l border-white/20 in-[.dark]:border-white/10 shadow-2xl flex flex-col pointer-events-auto transform transition-transform duration-300 ease-out ${
          isAnimating ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* هدر منو و دکمه ضربدر */}
        <div className="p-4 flex justify-between items-center border-b border-white/10">
          <h2 className="text-base font-bold text-text-primary">محصولات</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-text-secondary hover:text-rose-500 hover:bg-white/5 transition-colors cursor-pointer"
          >
            <IoCloseOutline className="w-6 h-6" />
          </button>
        </div>

        {/* لیست آیتم‌ها با اسکرول نرم */}
        <div className="p-4 flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
