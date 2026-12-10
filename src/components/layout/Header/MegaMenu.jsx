
"use client";

import { useEffect } from "react";

export default function MegaMenu({
  isOpen,
  onClose,
  onPanelsLeave,
  children,
  firstSubmenu,
  secondSubmenu,
  isFirstSubmenuOpen,
  isSecondSubmenuOpen,
}) {
  useEffect(() => {
    if (!isOpen) return;

    const escHandler = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", escHandler);

    return () => window.removeEventListener("keydown", escHandler);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-x-0 bottom-0 top-[var(--header-bottom,75px)] z-40 transition-opacity duration-300 ${
          isOpen
            ? "opacity-100"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Container مشترک سه پنل */}
      <div
        onMouseLeave={onPanelsLeave}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className={`absolute top-full right-0 z-50 h-[calc(100dvh-100%)] w-[49.5rem] transition-transform duration-300 ease-out ${
          isOpen
            ? "translate-x-0"
            : "translate-x-full pointer-events-none"
        }`}
      >
        {/* پنل اصلی */}
        <div
          className="absolute top-0 right-0 h-full w-70 overflow-y-auto
          bg-bg-secondary/35 backdrop-blur-xl
          border border-text/15
          shadow-[0_15px_40px_rgba(0,0,0,0.18)]
          "
        >
          {children}
        </div>

        {/* زیرمنوی اول */}
        <div
          className={`absolute top-0 right-[17.5rem] h-full w-64 overflow-y-auto
          bg-bg-secondary/35 backdrop-blur-xl
          border border-text/15
          shadow-[0_15px_40px_rgba(0,0,0,0.18)]
          transition-[opacity,transform,visibility] duration-300 ease-out
          ${
            isOpen && isFirstSubmenuOpen
              ? "translate-x-0 opacity-100 visible pointer-events-auto"
              : "translate-x-3 opacity-0 invisible pointer-events-none"
          }`}
        >
          {firstSubmenu}
        </div>

        {/* زیرمنوی دوم */}
        <div
          className={`absolute top-0 right-[33.5rem] h-full w-64 overflow-y-auto
          bg-bg-secondary/35 backdrop-blur-xl
          border border-text/15
          shadow-[0_15px_40px_rgba(0,0,0,0.18)]
          transition-[opacity,transform,visibility] duration-300 ease-out
          ${
            isOpen && isSecondSubmenuOpen
              ? "translate-x-0 opacity-100 visible pointer-events-auto"
              : "translate-x-3 opacity-0 invisible pointer-events-none"
          }`}
        >
          {secondSubmenu}
        </div>
      </div>
    </>
  );
}
