"use client";

import { useState, useEffect, Suspense } from "react";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { FiArrowRight, FiLock, FiPhone ,FiShield} from "react-icons/fi";
import { getGuestCart, saveGuestCart } from "@/utils/guestCart";
import { toast } from "react-hot-toast";

// استایل شیشه‌ای، مات و نئونی مطابق کل پروژه
const glassCard = `
  relative isolate rounded-3xl border transition-all duration-300 backdrop-blur-2xl
  border-violet-300/60 bg-white/40 shadow-[0_12px_40px_rgba(70,45,120,0.12),inset_0_1px_0_rgba(255,255,255,0.8)]
  in-[.dark]:border-violet-500/30 in-[.dark]:bg-[#100b20]/50 
  in-[.dark]:shadow-[0_16px_40px_rgba(0,0,0,0.4),0_0_28px_rgba(139,92,246,0.16),inset_0_1px_0_rgba(255,255,255,0.12)]
`;

const inputClass = `
  w-full rounded-2xl border border-violet-200/70 bg-white/70 px-4 py-3.5 text-gray-900 
  shadow-sm outline-none! transition placeholder:text-gray-400 
  focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 
  in-[.dark]:border-white/10 in-[.dark]:bg-black/40 in-[.dark]:text-white in-[.dark]:placeholder:text-gray-500
`;

// تبدیل اعداد فارسی به انگلیسی برای جلوگیری از خطای کاربر
const toEnglishDigits = (str) => {
  return str.replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
};

function AuthContent() {
  const [step, setStep] = useState("phone"); // 'phone' | 'otp'
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(0);

  const searchParams = useSearchParams();
  const requestedCallback = searchParams?.get("callback") || "/";

  // تایمر شمارش معکوس
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // اعتبارسنجی شماره موبایل ایران
  const validateIranianPhone = (phoneNumber) => {
    const phoneRegex = /^09[0-9]{9}$/;
    return phoneRegex.test(phoneNumber);
  };

  // ارسال کد OTP
  const sendOtpRequest = async (phoneNumber) => {
    const cleanPhone = toEnglishDigits(phoneNumber.trim());
    if (!validateIranianPhone(cleanPhone)) {
      setError("شماره موبایل معتبر نیست. (مثال: 09123456789)");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await axios.post("/api/auth/send-otp", { phone: cleanPhone });
      setStep("otp");
      setCountdown(120);
      toast.success("کد تأیید ارسال شد");
    } catch (err) {
      const message = err.response?.data?.error || "خطایی رخ داد. دوباره تلاش کنید.";
      setError(message);
      
      const match = message.match(/(\d+)\s*ثانیه/);
      if (match) {
        setCountdown(parseInt(match[1], 10));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    sendOtpRequest(phone);
  };

  const handleResendOtp = () => {
    if (countdown > 0 || loading) return;
    setOtp("");
    sendOtpRequest(phone);
  };

  // تایید کد OTP و ادغام سبد خرید
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const cleanPhone = toEnglishDigits(phone.trim());
    const cleanOtp = toEnglishDigits(otp.trim());

    try {
      await axios.post("/api/auth/verify-otp", {
        phone: cleanPhone,
        code: cleanOtp,
      });

      // ادغام سبد خرید مهمان در صورت وجود
      const guestCart = getGuestCart();
      if (guestCart?.length) {
        try {
          const items = guestCart.map(({ productId, quantity }) => ({ productId, quantity }));
          const { data } = await axios.post("/api/carts/merge", { items });
          
          if (data?.skipped?.length) {
            saveGuestCart(guestCart.filter((_, index) => data.skipped.includes(index)));
            window.location.replace("/cart?merge=partial");
            return;
          } else {
            saveGuestCart([]); // پاک‌سازی سبد مهمان بعد از انتقال کامل
          }
        } catch {
          window.location.replace("/cart?merge=failed");
          return;
        }
      }

      // هدایت امن به صفحه مقصد
      let destination = "/";
      try {
        const url = new URL(requestedCallback, window.location.origin);
        if (requestedCallback.startsWith("/") && url.origin === window.location.origin) {
          destination = url.pathname + url.search;
        }
      } catch {
        destination = "/";
      }

      toast.success("با موفقیت وارد شدید");
      window.location.replace(destination);
    } catch (err) {
      const message = err.response?.data?.error || "کد تأیید اشتباه یا منقضی شده است.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative isolate flex min-h-[85vh] items-center justify-center px-4 py-12 text-gray-900 in-[.dark]:text-white">
      {/* هاله‌های نوری پس‌زمینه */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-violet-600/15 blur-3xl in-[.dark]:bg-violet-600/20" />
        <div className="absolute -left-36 bottom-10 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl in-[.dark]:bg-fuchsia-600/15" />
      </div>

      <section className="w-full max-w-md">
        <div className={`${glassCard} p-6 sm:p-9`}>
          {/* خط نئونی بالای کارت */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent"
          />

          <div className="relative">
            {/* سربرگ */}
            <div className="mb-7 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide text-violet-600 bg-violet-500/10 border border-violet-500/20 mb-3 in-[.dark]:text-violet-400">
                <FiShield size={13} />
                ورود امن به سیستم
              </span>

              <h1 className="text-2xl font-black sm:text-3xl mt-1">
                {step === "phone" ? "ورود | ثبت‌نام" : "تأیید شماره موبایل"}
              </h1>

              <p className="mt-3 text-sm leading-6 text-gray-600 in-[.dark]:text-gray-400">
                {step === "phone"
                  ? "شماره موبایل خود را وارد کنید تا کد تأیید ارسال شود."
                  : `کد ۵ رقمی ارسال‌شده به ${phone} را وارد کنید.`}
              </p>
            </div>

            {/* نمایش ارور */}
            {error && (
              <div
                role="alert"
                className="mb-5 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-600 in-[.dark]:text-red-400 backdrop-blur-md"
              >
                {error}
              </div>
            )}

            {/* مرحله ۱: فرم شماره موبایل */}
            {step === "phone" ? (
              <form onSubmit={handleSendOtp} className="space-y-5">
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-gray-700 in-[.dark]:text-gray-300"
                  >
                    شماره موبایل
                  </label>

                  <div className="relative">
                    <FiPhone
                      aria-hidden="true"
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <input
                      id="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      placeholder="09123456789"
                      className={`${inputClass} pr-11`}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (error) setError("");
                      }}
                      required
                      dir="ltr"
                      disabled={loading || countdown > 0}
                    />
                  </div>
                  <p className="mt-2 text-xs text-gray-500 in-[.dark]:text-gray-400">
                    شماره باید با 09 شروع شده و ۱۱ رقم باشد.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading || countdown > 0}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 hover:bg-violet-700 px-5 py-3.5 font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] transition-all hover:-translate-y-0.5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                >
                  {loading ? "در حال ارسال..." : countdown > 0 ? `صبر کنید (${countdown}s)` : "ارسال کد یک‌بار مصرف"}
                  {!loading && countdown === 0 && <FiArrowRight className="rotate-180" />}
                </button>

                {countdown > 0 && (
                  <p className="text-center text-xs text-violet-500 font-medium">
                    درخواست مجدد تا {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, "0")} دیگر
                  </p>
                )}
              </form>
            ) : (
              /* مرحله ۲: فرم وارد کردن کد OTP */
              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <div>
                  <label
                    htmlFor="otp"
                    className="mb-2 block text-sm font-semibold text-gray-700 in-[.dark]:text-gray-300"
                  >
                    کد تأیید ۵ رقمی
                  </label>

                  <div className="relative">
                    <FiLock
                      aria-hidden="true"
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <input
                      id="otp"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={5}
                      placeholder="• • • • •"
                      className={`${inputClass} pr-11 text-center text-2xl font-bold tracking-[0.5em]`}
                      value={otp}
                      onChange={(e) => {
                        setOtp(e.target.value.replace(/\D/g, ""));
                        if (error) setError("");
                      }}
                      required
                      dir="ltr"
                      disabled={loading}
                      autoFocus
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-600 hover:bg-violet-700 px-5 py-3.5 font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] transition-all hover:-translate-y-0.5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "در حال بررسی..." : "تأیید و ورود به حساب"}
                  {!loading && <FiArrowRight className="rotate-180" />}
                </button>

                {/* دکمه ارسال مجدد */}
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={countdown > 0 || loading}
                  className="w-full rounded-xl py-2 text-center text-xs sm:text-sm font-semibold text-gray-600 transition hover:text-violet-600 disabled:cursor-not-allowed disabled:opacity-40 in-[.dark]:text-gray-400 in-[.dark]:hover:text-violet-400"
                >
                  {countdown > 0 
                    ? `ارسال مجدد کد تا (${countdown} ثانیه دیگر)` 
                    : "ارسال مجدد کد تأیید"}
                </button>

                {/* دکمه ویرایش شماره */}
                <button
                  type="button"
                  onClick={() => {
                    setStep("phone");
                    setOtp("");
                    setError("");
                    setCountdown(0);
                  }}
                  className="w-full rounded-xl py-1 text-center text-xs font-medium text-gray-500 transition hover:text-gray-800 in-[.dark]:text-gray-400 in-[.dark]:hover:text-white"
                >
                  ویرایش شماره موبایل
                </button>
              </form>
            )}

            {/* فوتر کارت */}
            <div className="mt-7 border-t border-violet-500/10 pt-4 text-center text-xs text-gray-500 in-[.dark]:text-gray-400">
              <span className="inline-flex items-center gap-1.5">
                <FiLock size={12} />
                اطلاعات ورود شما به‌صورت رمزنگاری‌شده پردازش می‌شود.
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[80vh] flex items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-violet-500 border-t-transparent" />
        </div>
      }
    >
      <AuthContent />
    </Suspense>
  );
}
