
"use client";

import { AiOutlineMenuUnfold } from "react-icons/ai";
import { IoIosArrowBack } from "react-icons/io";
import { MdLaptopChromebook } from "react-icons/md";
import { CiMobile1 } from "react-icons/ci";
import { TbDeviceIpadHorizontal } from "react-icons/tb";
import { GiConsoleController } from "react-icons/gi";
import { FaArrowRightLong } from "react-icons/fa6";

import Offcanvas from "./Offcanvas.jsx";
import MegaMenu from "./MegaMenu.jsx";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const menuData = {
  main: [
    {
      name: "laptop",
      label: "لپتاپ",
      icon: <MdLaptopChromebook className="me-1" />,
    },
    {
      name: "mobile",
      label: "موبایل",
      icon: <CiMobile1 className="me-1" />,
    },
    {
      name: "tablet",
      label: "تبلت",
      icon: <TbDeviceIpadHorizontal className="me-1" />,
    },
    {
      name: "console",
      label: "کنسول",
      icon: <GiConsoleController className="me-1" />,
    },
  ],

  لپتاپ: [
    { label: "ایسوس", name: "asus" },
    { label: "لنوو", name: "lenovo" },
    { label: "مک", name: "apple" },
    { label: "اچ پی", name: "hp" },
    { label: "ام اس آی", name: "msi" },
  ],

  ایسوس: [
    { label: "asus ROG", name: "rog" },
    { label: "asus TUF", name: "tuf" },
    { label: "asus zenbook", name: "zenbook" },
  ],

  لنوو: [
    { label: "Legion", name: "legion" },
    { label: "LOQ", name: "loq" },
    { label: "ideapad", name: "ideapad" },
  ],

  مک: [
    { label: "air", name: "macbookair" },
    { label: "pro", name: "macbookpro" },
  ],

  موبایل: [
    { label: "آیفون", name: "apple" },
    { label: "سامسونگ", name: "samsung" },
    { label: "شیائومی", name: "xiaomi" },
  ],

  آیفون: [
    { label: "iphone 17", name: "iphone17" },
    { label: "iphone 16", name: "iphone16" },
  ],

  سامسونگ: [
    { label: "a 56", name: "a56" },
    { label: "a 36", name: "a36" },
  ],

  شیائومی: [
    { label: "poco x7", name: "poco" },
    { label: "redmi note 14", name: "redmi" },
  ],

  تبلت: [
    { label: "آیپد", name: "apple" },
    { label: "تبلت سامسونگ", name: "samsung" },
  ],

  کنسول: [
    { label: "PS5", name: "sony" },
    { label: "Xbox", name: "microsoft" },
  ],
};

export default function HeaderDown() {
  const router = useRouter();

  // -------------------------------
  // منوی موبایل
  // -------------------------------

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [history, setHistory] = useState(["main"]);

  const currentMenuLevel = history[history.length - 1];

  const goForward = (nextLevel) => {
    setHistory([...history, nextLevel]);
  };

  const goBack = () => {
    if (history.length > 1) {
      setHistory(history.slice(0, -1));
    }
  };

  // -------------------------------
  // اطلاعات پروفایل کاربر
  // -------------------------------

  const { data: profileData } = useQuery({
    queryKey: ["user-profile"],

    queryFn: async () => {
      try {
        const res = await axios.get("/api/profile");
        return res.data.user;
      } catch {
        return null;
      }
    },

    staleTime: 1000 * 60 * 5,
  });

  const isAdmin = profileData?.id === 1;

  // -------------------------------
  // تشخیص مسیر منوی موبایل
  // -------------------------------

  const activeCategory = menuData.main.find(
    (item) => item.label === history[1]
  );

  let activeBrand = null;

  if (activeCategory) {
    activeBrand = menuData[history[1]].find(
      (item) => item.label === history[2]
    );
  }

  let activeModel = null;

  if (activeCategory && activeBrand) {
    activeModel = menuData[history[2]].find(
      (item) => item.label === history[3]
    );
  }

  // -------------------------------
  // منوی دسکتاپ
  // -------------------------------

  const [isDesktopMenuOpen, setIsDesktopMenuOpen] = useState(false);

  // دسته‌ای که نشانگر موس روی آن قرار دارد
  const [activeDesktopCategory, setActiveDesktopCategory] = useState(null);

  // برندی که نشانگر موس روی آن قرار دارد
  const [activeDesktopBrand, setActiveDesktopBrand] = useState(null);

  // وضعیت نمایش زیرمنوی اول
  const isFirstSubmenuOpen =
    activeDesktopCategory !== null &&
    Object.prototype.hasOwnProperty.call(
      menuData,
      activeDesktopCategory.label
    );

  // وضعیت نمایش زیرمنوی دوم
  const isSecondSubmenuOpen =
    activeDesktopBrand !== null &&
    Object.prototype.hasOwnProperty.call(
      menuData,
      activeDesktopBrand.label
    );

  // بستن کامل منوی دسکتاپ
  const closeDesktopMenu = () => {
    setIsDesktopMenuOpen(false);
    setActiveDesktopCategory(null);
    setActiveDesktopBrand(null);
  };

  // خروج موس از محدوده هر سه پنل
  const handleDesktopPanelsLeave = () => {
    setActiveDesktopCategory(null);
    setActiveDesktopBrand(null);
  };

  // -------------------------------
  // محتوای زیرمنوی اول
  // -------------------------------

  const firstSubmenuContent = (
    <ul className="w-full mt-2">
      {isFirstSubmenuOpen &&
        menuData[activeDesktopCategory.label].map((item2, index2) => (
          <li
            key={index2}
            onMouseEnter={() => {
              if (
                Object.prototype.hasOwnProperty.call(
                  menuData,
                  item2.label
                )
              ) {
                setActiveDesktopBrand(item2);
              } else {
                setActiveDesktopBrand(null);
              }
            }}
            className="flex justify-between items-center px-4"
          >
            <div
              className="cursor-pointer flex items-center justify-between w-full px-1 py-3
              border-b border-dotted rounded-[7px]
              hover:bg-primary hover:text-white
              transition-colors duration-200"
            >
              <a
                href={`/products?category=${activeDesktopCategory.name}&brand=${item2.name}`}
                className="flex justify-between items-center w-full"
              >
                <span className="flex items-center">
                  {item2.icon && item2.icon}
                  {item2.label}
                </span>

                {Object.prototype.hasOwnProperty.call(
                  menuData,
                  item2.label
                ) && <IoIosArrowBack />}
              </a>
            </div>
          </li>
        ))}
    </ul>
  );

  // -------------------------------
  // محتوای زیرمنوی دوم
  // -------------------------------

  const secondSubmenuContent = (
    <ul className="w-full mt-2">
      {isSecondSubmenuOpen &&
        menuData[activeDesktopBrand.label].map((item3, index3) => (
          <li key={index3} className="px-4 list-none">
            <div
              className="cursor-pointer flex items-center justify-between w-full px-1 py-3
              border-b border-dotted rounded-[7px]
              hover:bg-primary hover:text-white
              transition-colors duration-200"
            >
              <a
                href={`/products?category=${activeDesktopCategory.name}&brand=${activeDesktopBrand.name}&model=${item3.name}`}
                className="flex items-center justify-between w-full"
              >
                <span className="flex items-center">
                  {item3.icon && item3.icon}
                  {item3.label}
                </span>

                {Object.prototype.hasOwnProperty.call(
                  menuData,
                  item3.label
                ) && <IoIosArrowBack />}
              </a>
            </div>
          </li>
        ))}
    </ul>
  );

  // -------------------------------
  // خروجی کامپوننت
  // -------------------------------

  return (
    <header className="z-30 py-7 sticky top-0">
      <div
        className="absolute inset-0 -z-10 bg-bg-secondary/5 backdrop-blur-xl
        border-y border-white/60 in-[.dark]:border-white/10 pointer-events-none"
      />

      <div className="container">
        <div className="row grid grid-cols-[1fr_3fr] lg:grid-cols-[8fr_2fr]">
          <div>
            {/* دکمه منوی موبایل */}
            <button
              className="lg:hidden cursor-pointer"
              onClick={() => {
                setIsMenuOpen(true);
                setHistory(["main"]);
              }}
            >
              <AiOutlineMenuUnfold className="w-8 h-8" />
            </button>

            {/* منوی آفکنوس موبایل */}
            <Offcanvas
              isOpen={isMenuOpen}
              onClose={() => setIsMenuOpen(false)}
            >
              {history.length > 1 && (
                <div
                  className="p-4 flex items-center cursor-pointer"
                  onClick={goBack}
                >
                  <FaArrowRightLong />
                  <span className="mr-2">بازگشت</span>
                </div>
              )}

              {history.length === 2 && activeCategory && (
                <a
                  href={`/products?category=${activeCategory.name}`}
                  className="mb-5 cursor-pointer inline-block border border-primary rounded-[7px] px-2 py-0.5"
                >
                  نمایش تمامی محصولات
                </a>
              )}

              {history.length === 3 && activeBrand && (
                <a
                  href={`/products?category=${activeCategory.name}&brand=${activeBrand.name}`}
                  className="mb-5 cursor-pointer inline-block border border-primary rounded-[7px] px-2 py-0.5"
                >
                  نمایش تمامی محصولات
                </a>
              )}

              <ul>
                {menuData[currentMenuLevel].map((item, index) => {
                  const hasSubMenu = Object.prototype.hasOwnProperty.call(
                    menuData,
                    item.label
                  );

                  return (
                    <li
                      key={index}
                      className="cursor-pointer flex justify-between items-center border-b border-dotted last:border-0 py-3"
                      onClick={() => {
                        if (hasSubMenu) {
                          goForward(item.label);
                        } else {
                          if (history.length === 2) {
                            const finalUrl = `/products?category=${activeCategory.name}&brand=${item.name}`;

                            router.push(finalUrl);
                            setIsMenuOpen(false);
                          }

                          if (history.length === 3) {
                            const finalUrl = `/products?category=${activeCategory.name}&brand=${activeBrand.name}&model=${item.name}`;

                            router.push(finalUrl);
                            setIsMenuOpen(false);
                          }
                        }
                      }}
                    >
                      <span className="inline-flex items-center">
                        {item.icon && item.icon}
                        <span>{item.label}</span>
                      </span>

                      {hasSubMenu && <IoIosArrowBack />}
                    </li>
                  );
                })}
              </ul>
            </Offcanvas>

            {/* -------------------------------
                منوی دسکتاپ
            -------------------------------- */}

            <div className="hidden lg:inline-flex">
              <button
                onClick={() => {
                  setIsDesktopMenuOpen(true);
                  setActiveDesktopCategory(null);
                  setActiveDesktopBrand(null);
                }}
                type="button"
                className="flex items-center border-b-3 border-primary rounded-[7px] py-1 px-2 hover:border-primary-hover hover:text-text-hover"
              >
                <AiOutlineMenuUnfold />
                <span>محصولات</span>
              </button>

              <MegaMenu
                isOpen={isDesktopMenuOpen}
                onClose={closeDesktopMenu}
                onPanelsLeave={handleDesktopPanelsLeave}
                firstSubmenu={firstSubmenuContent}
                secondSubmenu={secondSubmenuContent}
                isFirstSubmenuOpen={isFirstSubmenuOpen}
                isSecondSubmenuOpen={isSecondSubmenuOpen}
              >
                <ul className="w-full mt-2">
                  {menuData.main.map((item, index) => (
                    <li
                      key={index}
                      onMouseEnter={() => {
                        setActiveDesktopCategory(item);
                        setActiveDesktopBrand(null);
                      }}
                      className="flex justify-between items-center px-4"
                    >
                      <div
                        className="cursor-pointer flex items-center justify-between w-full px-1 py-3
                        border-b border-dotted rounded-[7px]
                        hover:bg-primary hover:text-white
                        transition-colors duration-200"
                      >
                        <a
                          href={`/products?category=${item.name}`}
                          className="flex items-center justify-between w-full"
                        >
                          <span className="flex items-center">
                            {item.icon && item.icon}
                            {item.label}
                          </span>

                          {Object.prototype.hasOwnProperty.call(
                            menuData,
                            item.label
                          ) && <IoIosArrowBack />}
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </MegaMenu>
            </div>
          </div>

          {/* منوی سمت چپ هدر */}
          <nav>
            <ul className="flex gap-3 items-center justify-end">
              <li>
                <a
                  href={isAdmin ? "/admin" : "/profile"}
                  className="flex items-center border-b-3 border-primary rounded-[7px] py-1 px-2 hover:border-primary-hover hover:text-text-hover"
                >
                  {isAdmin ? "پنل ادمین" : "پنل کاربری"}
                </a>
              </li>

              <li>
                <a
                  href="/about"
                  className="flex items-center border-b-3 border-primary rounded-[7px] py-1 px-2 hover:border-primary-hover hover:text-text-hover"
                >
                  درباره من
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
