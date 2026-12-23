"use client";

import { useState, useEffect, Suspense } from "react";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { FiArrowRight, FiLock, FiPhone, FiShield } from "react-icons/fi";
import { getGuestCart, saveGuestCart } from "@/utils/guestCart";
import { toast } from "react-hot-toast";

function AuthContent() {
  const [step, setStep] = useState("phone"); // 'phone' یا 'otp'
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(0);

  const searchParams = useSearchParams();
  const requestedCallback = searchParams.get("callback") || "/";


  // ⏱️ Countdown Timer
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

  // مرحله ۱: ارسال شماره موبایل
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateIranianPhone(phone)) {
      setError("شماره تلفن معتبر نیست. (مثال: 09123456789)");
      return;
    }

    setLoading(true);

    try {
      await axios.post("/api/auth/send-otp", { phone });
      setStep("otp");
      setCountdown(120); // 2 دقیقه برای درخواست مجدد
    } catch (err) {
      const message = err.response?.data?.error || "خطایی رخ داد. دوباره تلاش کنید.";
      setError(message);
      
      // 🕒 استخراج زمان باقیمانده از پیام خطا
      const match = message.match(/(\d+)\s*ثانیه/);
      if (match) {
        setCountdown(parseInt(match[1]));
      }
    } finally {
      setLoading(false);
    }
  };

  // مرحله ۲: تایید کد OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post("/api/auth/verify-otp", {
        phone,
        code: otp,
      });

      const guestCart = getGuestCart();
      if (guestCart.length) {
        try {
          const items = guestCart.map(({ productId, quantity }) => ({ productId, quantity }));
          const { data } = await axios.post("/api/carts/merge", { items });
          saveGuestCart(guestCart.filter((_, index) => data.skipped.includes(index)));
          if (data.skipped.length) {
            window.location.replace("/cart?merge=partial");
            return;
          }
        } catch {
          window.location.replace("/cart?merge=failed");
          return;
        }
      }

      let destination = "/";
      try {
        const url = new URL(requestedCallback, window.location.origin);
        if (requestedCallback.startsWith("/") && url.origin === window.location.origin) {
          destination = url.href;
        }
      } catch {
        destination = "/";
      }
      toast.success("خوش آمدید");
      window.location.replace(destination);
    } catch (err) {
      const message = err.response?.data?.error || "کد وارد شده اشتباه است.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  // Handle Resend OTP
  const handleResendOtp = () => {
    setOtp("");
    setError("");
    handleSendOtp(new Event('submit'));
  };

  const cardClass =
    "relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/70 bg-white/65 p-6 shadow-[0_25px_80px_-35px_rgba(15,23,42,0.35)] backdrop-blur-2xl in-[.dark]:border-white/10 in-[.dark]:bg-neutral-900/65 in-[.dark]:shadow-black/40 sm:p-9";

  const inputClass =
    "w-full rounded-2xl border border-white/70 bg-white/70 px-4 py-3.5 text-neutral-900 shadow-sm outline-none transition placeholder:text-neutral-400 focus:border-primary/50 focus:ring-4 focus:ring-primary/10 in-[.dark]:border-white/10 in-[.dark]:bg-neutral-950/45 in-[.dark]:text-white in-[.dark]:placeholder:text-neutral-500";

  return (
    <main className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-4 py-10 text-neutral-900 in-[.dark]:text-white">
      {/* نورهای پس‌زمینه */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-28 -top-28 h-80 w-80 rounded-full bg-violet-300/30 blur-3xl in-[.dark]:bg-violet-500/15" />
        <div className="absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-sky-300/25 blur-3xl in-[.dark]:bg-sky-500/10" />
        <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-200/20 blur-3xl in-[.dark]:bg-fuchsia-500/10" />
      </div>

      <section className="relative z-10 w-full max-w-md">
        <div className={cardClass}>
          {/* هاله‌ی تزئینی داخل کارت */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-44 w-44 rounded-full bg-primary/10 blur-3xl"
          />

          <div className="relative">

            {/* عنوان */}
            <div className="mb-7 text-center">
              <p className="mb-2 text-xs font-bold tracking-wide text-primary">
                ورود امن به حساب کاربری
              </p>

              <h1 className="text-2xl font-black sm:text-3xl">
                {step === "phone" ? "ورود | ثبت‌نام" : "تأیید کد ورود"}
              </h1>

              <p className="mt-3 text-sm leading-6 text-neutral-600 in-[.dark]:text-neutral-400">
                {step === "phone"
                  ? "برای ادامه، شماره موبایل خود را وارد کنید."
                  : `کد تأیید به شماره ${phone} ارسال شد.`}
              </p>
            </div>

            {/* خطا */}
            {error && (
              <div
                role="alert"
                className="mb-5 rounded-2xl border border-red-200/70 bg-red-50/80 px-4 py-3 text-sm leading-6 text-red-700 backdrop-blur-xl in-[.dark]:border-red-400/15 in-[.dark]:bg-red-500/10 in-[.dark]:text-red-300"
              >
                {error}
              </div>
            )}

            {/* فرم شماره موبایل */}
            {step === "phone" ? (
              <form onSubmit={handleSendOtp} className="space-y-5">
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-neutral-700 in-[.dark]:text-neutral-300"
                  >
                    شماره موبایل
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder="09123456789"
                    className={inputClass}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (error) setError("");
                    }}
                    required
                    dir="ltr"
                    disabled={loading || countdown > 0}
                  />

                  <p className="mt-2 text-xs text-neutral-500 in-[.dark]:text-neutral-400">
                    شماره باید با 09 شروع شود و ۱۱ رقم داشته باشد.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading || countdown > 0}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-hover px-5 py-3.5 font-bold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? "در حال ارسال..." : countdown > 0 ? `صبر کنید (${countdown}s)` : "ارسال کد تأیید"}
                  {!loading && countdown === 0 && <FiArrowRight className="rotate-180" />}
                </button>

                {/* Timer Info */}
                {countdown > 0 && (
                  <div className="text-center text-xs text-neutral-500 in-[.dark]:text-neutral-400">
                    ⏱️ درخواست مجدد تا {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')} دقیقه دیگر
                  </div>
                )}
              </form>
            ) : (
              /* فرم کد OTP */
              <form onSubmit={handleVerifyOtp} className="space-y-5">
                <div>
                  <label
                    htmlFor="otp"
                    className="mb-2 block text-sm font-semibold text-neutral-700 in-[.dark]:text-neutral-300"
                  >
                    کد ۵ رقمی
                  </label>

                  <div className="relative">
                    <FiLock
                      aria-hidden="true"
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400"
                      size={18}
                    />

                    <input
                      id="otp"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={5}
                      placeholder="•••••"
                      className={`${inputClass} pr-11 text-center text-2xl font-bold tracking-[0.75em]`}
                      value={otp}
                      onChange={(e) => {
                        setOtp(e.target.value.replace(/\D/g, ""));
                        if (error) setError("");
                      }}
                      required
                      dir="ltr"
                      disabled={loading}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-hover px-5 py-3.5 font-bold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? "در حال بررسی..." : "تأیید و ورود"}
                  {!loading && <FiArrowRight className="rotate-180" />}
                </button>

                {/* Resend Button */}
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={countdown > 0 || loading}
                  className="w-full rounded-xl py-2 text-center text-sm font-medium text-neutral-600 transition hover:text-primary disabled:cursor-not-allowed disabled:opacity-50 in-[.dark]:text-neutral-400 in-[.dark]:hover:text-primary"
                >
                  {countdown > 0 
                    ? `ارسال مجدد کد (${countdown}s)` 
                    : "ارسال مجدد کد"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep("phone");
                    setOtp("");
                    setError("");
                    setCountdown(0);
                  }}
                  className="w-full rounded-xl py-2 text-center text-sm font-medium text-neutral-600 transition hover:text-primary in-[.dark]:text-neutral-400 in-[.dark]:hover:text-primary"
                >
                  ویرایش شماره موبایل
                </button>
              </form>
            )}

            <div className="mt-7 border-t border-neutral-200/70 pt-5 text-center text-xs text-neutral-500 in-[.dark]:border-white/10 in-[.dark]:text-neutral-400">
              <span className="inline-flex items-center gap-2">
                <FiLock size={13} />
                اطلاعات ورود شما به‌صورت امن پردازش می‌شود.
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
        <div className="flex min-h-[80vh] items-center justify-center text-sm text-neutral-500 in-[.dark]:text-neutral-400">
          در حال بارگذاری...
        </div>
      }
    >
      <AuthContent />
    </Suspense>
  );
}
