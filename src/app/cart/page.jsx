"use client";

import { useCart, useUpdateCartItem, useRemoveFromCart } from "@/components/hooks/useCart";
import Link from "next/link";
import Image from "next/image";
import { FaTrashCan, FaPlus, FaMinus, FaArrowRight } from "react-icons/fa6";
import { FaShoppingBag } from "react-icons/fa";
import { Suspense, useMemo } from "react";
import { useUser } from "@/components/hooks/useUser";
import { usePathname, useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";

// استایل شیشه‌ای، مات و نئونی مطابق کل پروژه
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
  const searchParams = useSearchParams();
  const mergeStatus = searchParams?.get("merge");
  
  if (!["partial", "failed"].includes(mergeStatus)) return null;
  
  return (
    <span role="status" className="text-xs md:text-sm text-amber-500 font-medium bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/20">
      {mergeStatus === "partial" 
        ? "برخی اقلام به‌دلیل موجودی منتقل نشدند." 
        : "انتقال سبد مهمان انجام نشد."}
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
    return items.reduce((acc, item) => acc + BigInt(item.price || 0) * BigInt(item.quantity || 1), 0n);
  }, [items]);

  const formatMoney = (value) => new Intl.NumberFormat("fa-IR").format(value);

  const handleIncrease = (item) => {
    updateCartItemMutation.mutate({
      itemId: item.id,
      quantity: item.quantity + 1,
    });
  };

  const handleDecrease = (item) => {
    if (item.quantity <= 1) {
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

  // لودینگ اولیه شیک و شیشه‌ای
  if (isUserLoading || isCartLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className={`p-8 text-center flex flex-col items-center gap-4 ${glassCard}`}>
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-violet-500 border-t-transparent" />
          <p className={`text-sm ${mutedText}`}>در حال فراخوانی سبد خرید...</p>
        </div>
      </div>
    );
  }

  // وضعیت عدم ورود کاربر
  if (!userId) {
    return (
      <div className="relative isolate min-h-screen flex items-center justify-center px-4">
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
          <h2 className="text-xl font-bold mb-3">برای مشاهده سبد خرید وارد شوید</h2>
          <p className={`text-sm mb-6 ${mutedText}`}>جهت ثبت سفارش و مشاهده اقلام، ابتدا وارد حساب خود شوید.</p>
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

  // وضعیت خطا در دریافت دیتای سبد
  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className={`p-8 max-w-md w-full text-center ${glassCard}`}>
          <p className="text-red-500 font-bold mb-4">خطایی در دریافت اطلاعات سبد خرید رخ داد.</p>
          <button 
            onClick={() => window.location.reload()} 
            className="text-xs bg-violet-600/20 text-violet-400 border border-violet-500/30 px-4 py-2 rounded-lg hover:bg-violet-600/30 transition-all"
          >
            تلاش مجدد
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="relative isolate min-h-screen px-4 py-10 text-gray-900 transition-colors duration-300 sm:px-6 sm:py-14 lg:px-8 in-[.dark]:text-gray-100">
      {/* هاله‌های نوری پس‌زمینه بدون ایجاد اسکرول افقی */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-violet-600/15 blur-3xl in-[.dark]:bg-violet-600/20" />
        <div className="absolute -left-36 top-[35rem] h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl in-[.dark]:bg-fuchsia-600/15" />
      </div>

      {/* لودر نرم آپدیت آیتم‌ها */}
      {isUpdating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 backdrop-blur-[2px] transition-all">
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-violet-500 border-t-transparent" />
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h1 className="text-2xl md:text-3xl font-black flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-600 in-[.dark]:text-violet-400 shadow-sm">
              <FaShoppingBag />
            </span>
            <span>سبد خرید شما</span>
          </h1>

          <Suspense fallback={null}>
            <MergeNotice />
          </Suspense>
        </div>

        {items.length === 0 ? (
          /* سبد خرید خالی */
          <div className={`p-12 text-center ${glassCard}`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent"
            />
            <div className="bg-violet-500/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-violet-600 in-[.dark]:text-violet-400 border border-violet-500/20">
              <FaShoppingBag className="text-4xl" />
            </div>
            <h2 className="text-xl font-bold mb-2">سبد خرید شما خالی است!</h2>
            <p className={`text-sm mb-8 ${mutedText}`}>کالایی به سبد خرید خود اضافه نکرده‌اید.</p>
            <Link
              href="/"
              className="bg-violet-600 hover:bg-violet-700 text-white! px-8 py-3.5 rounded-xl font-bold shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              <FaArrowRight />
              بازگشت به فروشگاه
            </Link>
          </div>
        ) : (
          /* سبد خرید دارای محصول */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* لیست آیتم‌ها */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div 
                  key={item.id} 
                  className={`${glassCard} p-4 md:p-6 flex flex-col sm:flex-row items-center gap-4 md:gap-6 hover:border-violet-400/60 transition-all`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent"
                  />

                  {/* عکس محصول */}
                  <div className="relative w-24 h-24 md:w-28 md:h-28 shrink-0 rounded-xl overflow-hidden bg-white/40 in-[.dark]:bg-black/30 border border-violet-500/10 p-2">
                    <Image
                      src={item.product?.img || "/placeholder.png"}
                      alt={item.product?.name || "محصول"}
                      fill
                      sizes="112px"
                      className="object-contain"
                    />
                  </div>

                  {/* مشخصات */}
                  <div className="flex-1 text-center sm:text-right">
                    <h3 className="text-base md:text-lg font-bold mb-1 line-clamp-1">{item.product?.name}</h3>
                    <p className="text-violet-600 in-[.dark]:text-violet-400 font-black mb-2 text-base">
                      {formatMoney(BigInt(item.price || 0))} تومان
                    </p>
                    <p className={`text-xs ${subtleText}`}>شناسه کالا: {item.product?.id}</p>
                  </div>

                  {/* کنترل تعداد و حذف */}
                  <div className="flex items-center justify-between w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0 border-violet-500/10 gap-4">
                    <div className="flex items-center border border-violet-500/20 in-[.dark]:border-white/10 rounded-xl overflow-hidden bg-white/60 in-[.dark]:bg-black/40 backdrop-blur-md">
                      <button 
                        disabled={isUpdating}
                        onClick={() => handleDecrease(item)}
                        className="p-2.5 hover:bg-violet-500/10 transition-colors text-gray-700 in-[.dark]:text-gray-300 disabled:opacity-50"
                        aria-label="کاهش تعداد"
                      >
                        <FaMinus className="text-xs" />
                      </button>

                      <span className="px-3.5 font-bold text-sm min-w-[2rem] text-center">{item.quantity}</span>

                      <button 
                        disabled={isUpdating || item.quantity >= 99}
                        onClick={() => handleIncrease(item)}
                        className="p-2.5 hover:bg-violet-500/10 transition-colors text-gray-700 in-[.dark]:text-gray-300 disabled:opacity-50"
                        aria-label="افزایش تعداد"
                      >
                        <FaPlus className="text-xs" />
                      </button>
                    </div>

                    <button 
                      disabled={isUpdating}
                      onClick={() => handleRemove(item.id)}
                      className="p-2.5 text-red-500 hover:bg-red-500/10 rounded-xl transition-colors disabled:opacity-50"
                      title="حذف از سبد"
                      aria-label="حذف محصول"
                    >
                      <FaTrashCan className="text-lg" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* خلاصه فاکتور استیکی */}
            <div className="lg:col-span-1 sticky top-28">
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
                  onClick={() => toast("این بخش در نسخه‌ی آزمایشی فعال نیست.", { icon: "🛍️" })}
                >
                  تایید و ادامه خرید
                </button>

                <Link 
                  href="/products" 
                  className={`block text-center mt-4 text-xs font-semibold ${subtleText} hover:text-violet-500 transition-colors`}
                >
                  ← افزودن کالاهای بیشتر
                </Link>
              </div>
            </div>

          </div>
        )}
      </div>
    </main>
  );
}
