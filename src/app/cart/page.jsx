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

// استایل شیشه‌ای استاندارد هماهنگ با پروژه
const glassCard =
  "border border-white/60 bg-white/55 shadow-[0_12px_40px_-18px_rgba(30,20,70,0.18)] backdrop-blur-xl " +
  "in-[.dark]:border-white/10 in-[.dark]:bg-[#100b20]/55 " +
  "in-[.dark]:shadow-[0_12px_40px_-18px_rgba(0,0,0,0.7)]";

const mutedText = "text-gray-600 in-[.dark]:text-gray-300";
const subtleText = "text-gray-500 in-[.dark]:text-gray-400";
const EMPTY_ITEMS = [];

function MergeNotice() {
  const mergeStatus = useSearchParams().get("merge");
  if (!["partial", "failed"].includes(mergeStatus)) return null;
  return (
    <span role="status" className="text-sm text-amber-600">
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
  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
</div>

    );
  }

  if (!userId) {
    return (
      <div className="relative isolate min-h-screen flex items-center justify-center px-4 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl in-[.dark]:bg-primary/15" />
        </div>
        <div className={`max-w-md w-full rounded-[2rem] p-8 text-center ${glassCard}`}>
          <div className="bg-primary/10 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary text-3xl">
            <FaShoppingBag />
          </div>
          <h2 className="text-xl font-bold mb-3">
            برای مشاهده سبد خرید باید وارد حساب کاربری شوید
          </h2>
          <Link
            href={`/auth?callback=${encodeURIComponent(pathname)}`}
            className="w-full bg-primary text-white! py-3.5 rounded-xl font-bold inline-flex items-center justify-center gap-2 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all"
          >
            ورود به حساب کاربری
          </Link>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 bg-bg-tertiary">
        <div className={`rounded-2xl p-6 ${glassCard}`}>
          خطایی در دریافت اطلاعات سبد خرید رخ داد. لطفاً دوباره تلاش کنید.
        </div>
      </div>
    );
  }

  return (
    <main className="relative isolate min-h-screen overflow-hidden px-4 py-10 text-gray-900 transition-colors duration-300 sm:px-6 sm:py-14 lg:px-8 in-[.dark]:text-gray-100">
      {/* لکه‌های نوری پس‌زمینه */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl in-[.dark]:bg-primary/15" />
        <div className="absolute -left-36 top-[40rem] h-80 w-80 rounded-full bg-fuchsia-400/10 blur-3xl in-[.dark]:bg-fuchsia-500/10" />
      </div>

      {/* لودینگ بارگذاری به‌روزرسانی */}
      {isUpdating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm transition-all">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      )}

      <div className="mx-auto max-w-6xl">
        <h1 className="text-2xl md:text-3xl font-extrabold mb-8 flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary">
            <FaShoppingBag />
          </span>
          <span>سبد خرید شما</span>
          <Suspense fallback={null}><MergeNotice /></Suspense>
        </h1>

        {items.length === 0 ? (
          /* حالت سبد خرید خالی */
          <div className={`rounded-[2rem] p-12 text-center ${glassCard}`}>
            <div className="bg-primary/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
              <FaShoppingBag className="text-4xl" />
            </div>
            <h2 className="text-xl font-bold mb-2">سبد خرید شما خالی است!</h2>
            <p className={`text-sm mb-8 ${mutedText}`}>به نظر می‌رسد هنوز محصولی به سبد خرید خود اضافه نکرده‌اید.</p>
            <Link
              href="/"
              className="bg-primary text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              <FaArrowRight />
              بازگشت به فروشگاه
            </Link>
          </div>
        ) : (
          /* حالت سبد خرید دارای محصول */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* بخش لیست محصولات (ستون اصلی) */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div 
                  key={item.id} 
                  className={`${Styles.cartItem} rounded-2xl p-4 md:p-6 flex flex-col sm:flex-row items-center gap-4 md:gap-6 transition-all hover:border-primary/30 ${glassCard}`}
                >
                  {/* تصویر محصول */}
                  <div className="relative w-24 h-24 md:w-32 md:h-32 shrink-0 rounded-xl overflow-hidden bg-gray-100/50 in-[.dark]:bg-gray-800/50 border border-black/5 in-[.dark]:border-white/5">
                    <Image
                      src={item.product.img || "/placeholder.png"}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* اطلاعات محصول */}
                  <div className="flex-1 text-center sm:text-right">
                    <h3 className="text-base md:text-lg font-bold mb-1">{item.product.name}</h3>
                    <p className="text-primary font-bold mb-2">{formatMoney(BigInt(item.price || 0))} تومان</p>
                    <p className={`text-xs ${subtleText}`}>کد محصول: {item.product.id}</p>
                  </div>

                  {/* کنترل تعداد و حذف */}
                  <div className="flex items-center justify-between w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0 border-black/5 in-[.dark]:border-white/5 gap-4">
                    <div className="flex items-center border border-black/10 in-[.dark]:border-white/10 rounded-xl overflow-hidden bg-white/40 in-[.dark]:bg-black/20">
                      <button 
                        disabled={isUpdating}
                        onClick={() => handleDecrease(item)}
                        className={`${Styles.quantityBtn} p-2.5 hover:bg-black/5 in-[.dark]:hover:bg-white/10 transition-colors`}
                      >
                        <FaMinus className="text-xs" />
                      </button>

                      <span className="px-4 font-bold text-sm">{item.quantity}</span>

                      <button 
                        disabled={isUpdating || item.quantity >= 99}
                        onClick={() => handleIncrease(item)}
                        className={`${Styles.quantityBtn} p-2.5 hover:bg-black/5 in-[.dark]:hover:bg-white/10 transition-colors`}
                      >
                        <FaPlus className="text-xs" />
                      </button>
                    </div>

                    <button 
                      onClick={() => handleRemove(item.id)}
                      className="p-2.5 text-red-500 hover:bg-red-500/10 rounded-xl transition-colors"
                      title="حذف محصول"
                    >
                      <FaTrashCan className="text-lg" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* بخش خلاصه سفارش (ستون کناری) */}
            <div className="lg:col-span-1">
              <div className={`rounded-2xl p-6 sticky top-24 ${glassCard}`}>
                <h2 className="text-xl font-bold mb-6 pb-3 border-b border-black/5 in-[.dark]:border-white/5">
                  خلاصه سفارش
                </h2>
                
                <div className="space-y-4 mb-6">
                  <div className={`flex justify-between text-sm ${mutedText}`}>
                    <span>جمع محصولات</span>
                    <span className="font-semibold text-gray-900 in-[.dark]:text-gray-100">{formatMoney(subtotal)} تومان</span>
                  </div>
                  <div className={`flex justify-between text-sm ${mutedText}`}>
                    <span>هزینه ارسال</span>
                    <span className="font-semibold text-green-500">رایگان</span>
                  </div>
                  <div className={`flex justify-between text-sm ${mutedText}`}>
                    <span>مالیات بر ارزش افزوده</span>
                    <span className="font-semibold text-gray-900 in-[.dark]:text-gray-100">۰ تومان</span>
                  </div>
                  <div className="border-t border-black/5 in-[.dark]:border-white/5 pt-4 flex justify-between items-center">
                    <span className="font-bold">مجموع کل</span>
                    <span className="text-xl font-black text-primary">{formatMoney(subtotal)} تومان</span>
                  </div>
                </div>

                <button 
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold text-base shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 active:scale-95 transition-all"
                  onClick={() => toast("این بخش در نسخه‌ی نمایشی فعال نیست.", { icon: "🛍️" })}
                >
                  تایید و ادامه خرید
                </button>

                <Link 
                  href="/" 
                  className={`block text-center mt-4 text-sm font-medium ${subtleText} hover:text-primary transition-colors`}
                >
                  ادامه خرید محصولات
                </Link>
              </div>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}
