"use client";
import { useCart, useUpdateCartItem, useRemoveFromCart } from "@/components/hooks/useCart";
import Link from "next/link";
import Image from "next/image";
import { FaTrashCan, FaPlus, FaMinus, FaArrowRight } from "react-icons/fa6";
import { FaShoppingBag } from "react-icons/fa";
import Styles from "./Cart.module.css";
import { Suspense, useMemo } from "react";
import { useUser } from "@/components/hooks/useUser";
import { usePathname, useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";

// استایل شیشه‌ای، مات و نئونی کاملاً هماهنگ با سکشن‌های اصلی و هیرو
const glassCard = `
  relative isolate rounded-2xl border transition-all duration-300 backdrop-blur-2xl
  border-violet-300/60 bg-white/35 shadow-[0_12px_40px_rgba(70,45,120,0.10),inset_0_1px_0_rgba(255,255,255,0.8)]
  in-[.dark]:border-violet-500/30 in-[.dark]:bg-[#100b20]/45 
  in-[.dark]:shadow-[0_16px_40px_rgba(0,0,0,0.4),0_0_28px_rgba(139,92,246,0.14),inset_0_1px_0_rgba(255,255,255,0.12)]
`;

const mutedText = "text-gray-600 in-[.dark]:text-gray-300";
const subtleText = "text-gray-500 in-[.dark]:text-gray-400";
const EMPTY_ITEMS = [];

function MergeNotice() {
  const mergeStatus = useSearchParams().get("merge");
  if (!["partial", "failed"].includes(mergeStatus)) return null;
  return (
    <span role="status" className="text-sm text-amber-600 font-medium">
      {mergeStatus === "partial" ? "برخی اقلام به‌دلیل محدودیت تعداد یا نبود محصول منتقل نشدند." : "انتقال سبد مهمان انجام نشد."} اقلام منتقل‌نشده در این مرورگر باقی مانده‌اند.
    </span>
  );
}

export default function CartPage() {
  const pathname = usePathname();

  const { userId, isLoading: isUserLoading } = useUser();
  const { data: cart, isLoading: isCartLoading, isError } = useCart(userId);

  const updateCartItemMutation = useUpdateCartItem();
  const removeFromCartMutation = useRemoveFromCart();
  const isUpdating = updateCartItemMutation.isPending || removeFromCartMutation.isPending;
  
  const items = cart?.items ?? EMPTY_ITEMS;
  const subtotal = useMemo(() => {
    return items.reduce((acc, item) => acc + BigInt(item.price || 0) * BigInt(item.quantity), 0n);
  }, [items]);
  const formatMoney = (value) => new Intl.NumberFormat("fa-IR").format(value);

  const handleIncrease = (item) => {
    updateCartItemMutation.mutate({
      itemId: item.id,
      quantity: item.quantity + 1,
    });
  };

  const handleDecrease = (item) => {
    if (item.quantity === 1) {
      removeFromCartMutation.mutate(item.id);
      return;
    }
    updateCartItemMutation.mutate({
      itemId: item.id,
      quantity: item.quantity - 1,
    });
  };

  const handleRemove = (itemId) => {
    removeFromCartMutation.mutate(itemId);
  };

  if (isUserLoading || isCartLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-violet-600"></div>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="relative isolate min-h-screen flex items-center justify-center px-4">
        {/* کانتینر افکت نور با overflow-hidden برای جلوگیری از اسکرول افقی */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-violet-600/15 blur-3xl" />
        </div>
        <div className={`max-w-md w-full p-8 text-center ${glassCard}`}>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent"
          />
          <div className="bg-violet-500/10 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-violet-600 in-[.dark]:text-violet-400 text-3xl border border-violet-500/20">
            <FaShoppingBag />
          </div>
          <h2 className="text-xl font-bold mb-3">
            برای مشاهده سبد خرید باید وارد حساب کاربری شوید
          </h2>
          <Link
            href={`/auth?callback=${encodeURIComponent(pathname)}`}
            className="w-full bg-violet-600 hover:bg-violet-700 text-white! py-3.5 rounded-xl font-bold inline-flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:-translate-y-0.5 transition-all"
          >
            ورود به حساب کاربری
          </Link>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 px-4">
        <div className={`p-6 max-w-md w-full text-center ${glassCard}`}>
          خطایی در دریافت اطلاعات سبد خرید رخ داد. لطفاً دوباره تلاش کنید.
        </div>
      </div>
    );
  }

  return (
    <main className="relative isolate min-h-screen px-4 py-10 text-gray-900 transition-colors duration-300 sm:px-6 sm:py-14 lg:px-8 in-[.dark]:text-gray-100">
      {/* 
        اصلاح کلیدی: اضافه شدن overflow-hidden به لایه نور پس‌زمینه.
        این کار نورهای بیرون‌زده (-left-36 و -right-32) را برش می‌دهد و اسکرول افقی صفحه را کاملاً حذف می‌کند،
        در حالی که به استیکی (sticky) بودن ستون خلاصه سفارش آسیبی نمی‌زند.
      */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-violet-600/15 blur-3xl in-[.dark]:bg-violet-600/20" />
        <div className="absolute -left-36 top-[35rem] h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl in-[.dark]:bg-fuchsia-600/15" />
      </div>

      {/* لودینگ هنگام آپدیت سبد خرید */}
      {isUpdating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm transition-all">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-violet-500"></div>
        </div>
      )}

      <div className="page-shell max-w-6xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-black mb-8 flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-600 in-[.dark]:text-violet-400 shadow-sm">
            <FaShoppingBag />
          </span>
          <span>سبد خرید شما</span>
          <Suspense fallback={null}><MergeNotice /></Suspense>
        </h1>

        {items.length === 0 ? (
          /* حالت سبد خرید خالی */
          <div className={`p-12 text-center ${glassCard}`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent"
            />
            <div className="bg-violet-500/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-violet-600 in-[.dark]:text-violet-400 border border-violet-500/20">
              <FaShoppingBag className="text-4xl" />
            </div>
            <h2 className="text-xl font-bold mb-2">سبد خرید شما خالی است!</h2>
            <p className={`text-sm mb-8 ${mutedText}`}>به نظر می‌رسد هنوز محصولی به سبد خرید خود اضافه نکرده‌اید.</p>
            <Link
              href="/"
              className="bg-violet-600 hover:bg-violet-700 text-white! px-8 py-3.5 rounded-xl font-bold shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              <FaArrowRight />
              بازگشت به فروشگاه
            </Link>
          </div>
        ) : (
          /* حالت سبد خرید دارای محصول */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* بخش لیست محصولات (ستون اصلی) */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div 
                  key={item.id} 
                  className={`${Styles.cartItem} ${glassCard} p-4 md:p-6 flex flex-col sm:flex-row items-center gap-4 md:gap-6 hover:border-violet-400/60 transition-all`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent"
                  />

                  {/* تصویر محصول */}
                  <div className="relative w-24 h-24 md:w-28 md:h-28 shrink-0 rounded-xl overflow-hidden bg-white/40 in-[.dark]:bg-black/30 border border-violet-500/10 p-2">
                    <Image
                      src={item.product.img || "/placeholder.png"}
                      alt={item.product.name}
                      fill
                      sizes="112px"
                      className="object-contain"
                    />
                  </div>

                  {/* اطلاعات محصول */}
                  <div className="flex-1 text-center sm:text-right">
                    <h3 className="text-base md:text-lg font-bold mb-1 line-clamp-1">{item.product.name}</h3>
                    <p className="text-violet-600 in-[.dark]:text-violet-400 font-black mb-2 text-base">
                      {formatMoney(BigInt(item.price || 0))} تومان
                    </p>
                    <p className={`text-xs ${subtleText}`}>شناسه کالا: {item.product.id}</p>
                  </div>

                  {/* کنترل تعداد و دکمه حذف */}
                  <div className="flex items-center justify-between w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0 border-violet-500/10 gap-4">
                    <div className="flex items-center border border-violet-500/20 in-[.dark]:border-white/10 rounded-xl overflow-hidden bg-white/60 in-[.dark]:bg-black/40 backdrop-blur-md">
                      <button 
                        disabled={isUpdating}
                        onClick={() => handleDecrease(item)}
                        className={`${Styles.quantityBtn} p-2.5 hover:bg-violet-500/10 transition-colors text-gray-700 in-[.dark]:text-gray-300`}
                        aria-label="کاهش تعداد"
                      >
                        <FaMinus className="text-xs" />
                      </button>

                      <span className="px-3.5 font-bold text-sm min-w-[2rem] text-center">{item.quantity}</span>

                      <button 
                        disabled={isUpdating || item.quantity >= 99}
                        onClick={() => handleIncrease(item)}
                        className={`${Styles.quantityBtn} p-2.5 hover:bg-violet-500/10 transition-colors text-gray-700 in-[.dark]:text-gray-300`}
                        aria-label="افزایش تعداد"
                      >
                        <FaPlus className="text-xs" />
                      </button>
                    </div>

                    <button 
                      onClick={() => handleRemove(item.id)}
                      className="p-2.5 text-red-500 hover:bg-red-500/10 rounded-xl transition-colors"
                      title="حذف از سبد"
                      aria-label="حذف محصول"
                    >
                      <FaTrashCan className="text-lg" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* بخش خلاصه سفارش (ستون کناری استیکی) */}
            <div className="lg:col-span-1 sticky top-30">
              <div className={`${glassCard} p-6`}>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent"
                />

                <h2 className="text-lg md:text-xl font-black mb-6 pb-3 border-b border-violet-500/15">
                  خلاصه سفارش
                </h2>
                
                <div className="space-y-4 mb-6">
                  <div className={`flex justify-between text-sm ${mutedText}`}>
                    <span>جمع کل اقلام</span>
                    <span className="font-semibold text-gray-900 in-[.dark]:text-gray-100">{formatMoney(subtotal)} تومان</span>
                  </div>
                  <div className={`flex justify-between text-sm ${mutedText}`}>
                    <span>هزینه ارسال</span>
                    <span className="font-semibold text-emerald-500">رایگان</span>
                  </div>
                  <div className={`flex justify-between text-sm ${mutedText}`}>
                    <span>مالیات بر ارزش افزوده</span>
                    <span className="font-semibold text-gray-900 in-[.dark]:text-gray-100">۰ تومان</span>
                  </div>
                  <div className="border-t border-violet-500/15 pt-4 flex justify-between items-center">
                    <span className="font-bold text-base">مبلغ قابل پرداخت</span>
                    <span className="text-xl font-black text-violet-600 in-[.dark]:text-violet-400">
                      {formatMoney(subtotal)} تومان
                    </span>
                  </div>
                </div>

                <button 
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white! py-3.5 rounded-xl font-bold text-base shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:-translate-y-0.5 active:scale-95 transition-all"
                  onClick={() => toast("این بخش در نسخه‌ی نمایشی فعال نیست.", { icon: "🛍️" })}
                >
                  تایید و ادامه خرید
                </button>

                <Link 
                  href="/" 
                  className={`block text-center mt-4 text-xs font-semibold ${subtleText} hover:text-violet-500 transition-colors`}
                >
                  ← بازگشت و افزودن کالاهای بیشتر
                </Link>
              </div>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}
