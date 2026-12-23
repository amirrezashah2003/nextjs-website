"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import Link from "next/link";
import ProfilePageSkeleton from "@/components/ProfilePageSkeleton/ProfilePageSkeleton";
import {
  HiOutlineUser,
  HiOutlineShoppingBag,
  HiOutlineLocationMarker,
  HiOutlineLogout,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineLogin,
} from "react-icons/hi";

// استایل شیشه‌ای، مات و نئونی مطابق سکشن‌های قبلی پروژه
const glassCard = `
  relative isolate overflow-hidden rounded-2xl border transition-all duration-300 backdrop-blur-2xl
  border-violet-300/60 bg-white/35 shadow-[0_12px_40px_rgba(70,45,120,0.10),inset_0_1px_0_rgba(255,255,255,0.8)]
  in-[.dark]:border-violet-500/30 in-[.dark]:bg-[#100b20]/45 
  in-[.dark]:shadow-[0_16px_40px_rgba(0,0,0,0.4),0_0_28px_rgba(139,92,246,0.14),inset_0_1px_0_rgba(255,255,255,0.12)]
`;

// کامپوننت خط نوری بالای کارت‌ها
const TopLightBorder = ({ opacity = "via-violet-400/70" }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent ${opacity} to-transparent`}
  />
);

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("info");
  const [loading, setLoading] = useState(true);
  const [notLoggedIn, setNotLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    nationalId: "",
  });
  const [saving, setSaving] = useState(false);

  const [showAddressModal, setShowAddressModal] = useState(false);
  const [addressForm, setAddressForm] = useState({
    title: "منزل",
    city: "",
    street: "",
    postalCode: "",
    receiverName: "",
    receiverPhone: "",
  });
  const [addingAddress, setAddingAddress] = useState(false);

  const inputClass =
    "w-full rounded-xl border border-violet-500/20 bg-white/60 px-4 py-3 text-neutral-900 shadow-sm outline-none! transition placeholder:text-neutral-400 focus:border-violet-500/60 focus:ring-4 focus:ring-violet-500/15 in-[.dark]:border-white/10 in-[.dark]:bg-[#0c071a]/50 in-[.dark]:text-neutral-100 in-[.dark]:placeholder:text-neutral-500 backdrop-blur-md";

  const secondaryText = "text-gray-600 in-[.dark]:text-gray-300";

  // رفع مشکل اسکرول افقی با اضافه کردن overflow-hidden به کانتینر نورها
  const decorativeBackground = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-violet-600/15 blur-3xl in-[.dark]:bg-violet-600/20" />
      <div className="absolute -left-36 top-[30rem] h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl in-[.dark]:bg-fuchsia-600/15" />
    </div>
  );

  const fetchProfile = async () => {
    try {
      const res = await axios.get("/api/profile", {
        withCredentials: true,
        headers: {
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
        },
      });

      if (res.data && (res.data.success || res.data.user)) {
        const userObj = res.data.user || res.data;

        setUserData(userObj);
        setFormData({
          name: userObj.name || "",
          email: userObj.email || "",
          nationalId: userObj.nationalId || "",
        });
        setNotLoggedIn(false);
      } else {
        setNotLoggedIn(true);
      }
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        setNotLoggedIn(true);
      } else {
        toast.error(
          err.response?.data?.message || "خطا در دریافت اطلاعات پروفایل"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(fetchProfile, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await axios.put("/api/profile", formData, {
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success("اطلاعات با موفقیت ذخیره شد");
        fetchProfile();
      }
    } catch (err) {
      toast.error("خطا در ذخیره اطلاعات");
    } finally {
      setSaving(false);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    setAddingAddress(true);

    try {
      const res = await axios.post("/api/addresses", addressForm, {
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success("آدرس جدید با موفقیت ثبت شد");
        setShowAddressModal(false);
        setAddressForm({
          title: "منزل",
          city: "",
          street: "",
          postalCode: "",
          receiverName: "",
          receiverPhone: "",
        });
        fetchProfile();
      }
    } catch (err) {
      toast.error(err.response?.data?.error || "خطا در ثبت آدرس");
    } finally {
      setAddingAddress(false);
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post(
        "/api/auth/logout",
        {},
        { withCredentials: true }
      );

      window.location.replace("/");
    } catch {
      toast.error("خروج انجام نشد. دوباره تلاش کنید.");
    }
  };

  const tabButtonClass = (isActive) =>
    `flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-right font-bold transition-all duration-200 ${
      isActive
        ? "border-violet-500/30 bg-violet-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.35)]"
        : "border-transparent bg-transparent text-gray-700 hover:bg-violet-500/10 hover:text-violet-600 in-[.dark]:text-gray-300 in-[.dark]:hover:bg-white/[0.06] in-[.dark]:hover:text-white"
    }`;

  if (loading) return <ProfilePageSkeleton />;

  if (notLoggedIn) {
    return (
      <div className="relative isolate flex min-h-screen items-center justify-center px-4 py-8 transition-colors sm:px-6 sm:py-12">
        {decorativeBackground}

        <div
          className={`${glassCard} w-full max-w-md p-8 text-center sm:p-10`}
        >
          <TopLightBorder />

          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 text-4xl text-violet-600 in-[.dark]:text-violet-400">
            <HiOutlineUser />
          </div>

          <p className="mb-2 text-xs font-bold text-violet-600 in-[.dark]:text-violet-400">
            حساب کاربری
          </p>
          <h2 className="mb-3 text-2xl font-black">
            به حساب خود وارد شوید
          </h2>
          <p className={`mb-8 text-sm leading-7 ${secondaryText}`}>
            برای مشاهده پنل کاربری خود لطفا وارد شوید
          </p>

          <Link
            href={`/auth?callback=${encodeURIComponent("/profile")}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 font-bold text-white! shadow-[0_0_20px_rgba(139,92,246,0.35)] transition hover:bg-violet-700 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <HiOutlineLogin className="text-xl" />
            ورود به حساب کاربری
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative isolate min-h-screen px-4 py-8 text-gray-900 transition-colors sm:px-6 sm:py-12 in-[.dark]:text-gray-100">
      {decorativeBackground}

      <main className="relative mx-auto max-w-6xl">
        {/* هدر بالای پروفایل */}
        <header
          className={`${glassCard} mb-7 flex flex-col items-center justify-between gap-5 p-5 sm:flex-row sm:p-7`}
        >
          <TopLightBorder />

          <div className="flex w-full items-center gap-4 sm:w-auto">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-violet-500/30 bg-violet-500/10 text-2xl font-black text-violet-600 in-[.dark]:text-violet-400">
              {userData?.name ? (
                userData.name[0].toUpperCase()
              ) : (
                <HiOutlineUser />
              )}
            </div>

            <div className="min-w-0">
              <p className="mb-1 text-xs font-bold text-violet-600 in-[.dark]:text-violet-400">
                پنل کاربری
              </p>
              <h1 className="truncate text-xl font-black sm:text-2xl">
                {userData?.name || "کاربر گرامی"}
              </h1>
              <p className={`mt-1 text-sm ${secondaryText}`} dir="ltr">
                {userData?.phone}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-500/10 in-[.dark]:text-red-400 sm:w-auto"
          >
            <HiOutlineLogout className="text-lg" />
            خروج از حساب
          </button>
        </header>

        {/* بدنه و تب‌ها */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-7 items-start">
          {/* منوی تب‌ها */}
          <nav
            className={`${glassCard} space-y-2 p-3`}
            aria-label="تب‌های حساب کاربری"
          >
            <TopLightBorder />

            <button
              type="button"
              onClick={() => setActiveTab("info")}
              className={tabButtonClass(activeTab === "info")}
            >
              <HiOutlineUser className="text-xl shrink-0" />
              <span>اطلاعات حساب</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={tabButtonClass(activeTab === "orders")}
            >
              <HiOutlineShoppingBag className="text-xl shrink-0" />
              <span>
                سفارش‌های من ({userData?.orders?.length || 0})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("addresses")}
              className={tabButtonClass(activeTab === "addresses")}
            >
              <HiOutlineLocationMarker className="text-xl shrink-0" />
              <span>
                آدرس‌های ثبت‌شده ({userData?.addresses?.length || 0})
              </span>
            </button>
          </nav>

          {/* محتوای تب فعال */}
          <section className={`${glassCard} min-w-0 p-5 sm:p-7 lg:col-span-3`}>
            <TopLightBorder />

            {activeTab === "info" && (
              <div>
                <div className="mb-6 border-b border-violet-500/15 pb-5">
                  <p className="mb-1 text-xs font-bold text-violet-600 in-[.dark]:text-violet-400">
                    مشخصات شخصی
                  </p>
                  <h2 className="text-xl font-black">
                    ویرایش اطلاعات حساب
                  </h2>
                </div>

                <form
                  onSubmit={handleUpdateProfile}
                  className="max-w-xl space-y-5"
                >
                  <div>
                    <label className={`mb-2 block text-sm font-medium ${secondaryText}`}>
                      نام و نام خانوادگی
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={`mb-2 block text-sm font-medium ${secondaryText}`}>
                      ایمیل (اختیاری)
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="example@gmail.com"
                      className={inputClass}
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className={`mb-2 block text-sm font-medium ${secondaryText}`}>
                      کد ملی
                    </label>
                    <input
                      type="text"
                      value={formData.nationalId}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          nationalId: e.target.value,
                        })
                      }
                      placeholder="۰۰۱۰۲۳۴۵۶۷"
                      className={inputClass}
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className={`mb-2 block text-sm font-medium ${secondaryText}`}>
                      شماره موبایل (غیرقابل تغییر)
                    </label>
                    <input
                      type="text"
                      disabled
                      value={userData?.phone || ""}
                      className="w-full cursor-not-allowed rounded-xl border border-violet-500/10 bg-white/20 px-4 py-3 text-gray-500 in-[.dark]:border-white/5 in-[.dark]:bg-white/[0.02]"
                      dir="ltr"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full rounded-xl bg-violet-600 px-6 py-3.5 font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] transition hover:bg-violet-700 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-52"
                  >
                    {saving ? "در حال ذخیره..." : "ذخیره تغییرات"}
                  </button>
                </form>
              </div>
            )}

            {activeTab === "orders" && (
              <div>
                <div className="mb-6 border-b border-violet-500/15 pb-5">
                  <p className="mb-1 text-xs font-bold text-violet-600 in-[.dark]:text-violet-400">
                    خریدهای شما
                  </p>
                  <h2 className="text-xl font-black">تاریخچه سفارش‌ها</h2>
                </div>

                {(userData?.orders?.length ?? 0) === 0 ? (
                  <div
                    className={`rounded-2xl border border-dashed border-violet-500/25 py-14 text-center in-[.dark]:border-violet-500/20 ${secondaryText}`}
                  >
                    <HiOutlineShoppingBag className="mx-auto mb-3 text-5xl opacity-40 text-violet-500" />
                    <p>هنوز سفارشی ثبت نکرده‌اید.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userData?.orders?.map((order) => (
                      <article
                        key={order.id}
                        className={`${glassCard} p-5`}
                      >
                        <TopLightBorder opacity="via-violet-400/50" />
                        <div className="flex flex-col justify-between gap-3 border-b border-violet-500/10 pb-4 text-sm sm:flex-row sm:items-center">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-black text-violet-600 in-[.dark]:text-violet-400">
                              سفارش #{order.id}
                            </span>
                            <span className="text-gray-300 in-[.dark]:text-gray-700">
                              |
                            </span>
                            <span className={secondaryText}>
                              {new Date(order.createdAt).toLocaleDateString(
                                "fa-IR"
                              )}
                            </span>
                          </div>

                          {order.status === "DELIVERED" ? (
                            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-600 in-[.dark]:text-emerald-400 border border-emerald-500/20">
                              <HiOutlineCheckCircle />
                              تحویل داده شده
                            </span>
                          ) : (
                            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-700 in-[.dark]:text-amber-400 border border-amber-500/20">
                              <HiOutlineClock />
                              در حال پردازش
                            </span>
                          )}
                        </div>

                        <div className="flex flex-col justify-between gap-4 pt-4 sm:flex-row sm:items-center">
                          <p className="text-sm leading-7 text-gray-600 in-[.dark]:text-gray-300">
                            <span className="text-gray-400 in-[.dark]:text-gray-500">
                              آدرس تحویل:{" "}
                            </span>
                            {order.addressText}
                          </p>

                          <p className="shrink-0 font-black text-violet-600 in-[.dark]:text-violet-400">
                            {Number(order.totalPrice).toLocaleString()} تومان
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "addresses" && (
              <div>
                <div className="mb-6 flex flex-col justify-between gap-4 border-b border-violet-500/15 pb-5 sm:flex-row sm:items-center">
                  <div>
                    <p className="mb-1 text-xs font-bold text-violet-600 in-[.dark]:text-violet-400">
                      محل‌های دریافت سفارش
                    </p>
                    <h2 className="text-xl font-black">آدرس‌های ثبت‌شده</h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAddressModal(true)}
                    className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] transition hover:bg-violet-700 hover:-translate-y-0.5"
                  >
                    + افزودن آدرس جدید
                  </button>
                </div>

                {showAddressModal && (
                  <div className={`${glassCard} mb-7 p-5 sm:p-6 border-violet-400/40`}>
                    <TopLightBorder />
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <h3 className="font-bold text-violet-600 in-[.dark]:text-violet-400">
                        افزودن آدرس جدید
                      </h3>
                      <button
                        type="button"
                        onClick={() => setShowAddressModal(false)}
                        className={`text-sm font-semibold transition hover:text-violet-600 ${secondaryText}`}
                      >
                        بستن
                      </button>
                    </div>

                    <form
                      onSubmit={handleAddAddress}
                      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                    >
                      <div>
                        <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                          عنوان آدرس (مثلا منزل، محل کار)
                        </label>
                        <input
                          type="text"
                          value={addressForm.title}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              title: e.target.value,
                            })
                          }
                          className={inputClass}
                          required
                        />
                      </div>

                      <div>
                        <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                          شهر
                        </label>
                        <input
                          type="text"
                          value={addressForm.city}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              city: e.target.value,
                            })
                          }
                          placeholder="مثلا تهران"
                          className={inputClass}
                          required
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                          آدرس دقیق (خیابان، پلاک، واحد)
                        </label>
                        <textarea
                          value={addressForm.street}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              street: e.target.value,
                            })
                          }
                          placeholder="مثلا خیابان ولیعصر، کوچه فلان، پلاک ۱۰"
                          className={`${inputClass} resize-y`}
                          rows={3}
                          required
                        />
                      </div>

                      <div>
                        <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                          کد پستی (اختیاری)
                        </label>
                        <input
                          type="text"
                          value={addressForm.postalCode}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              postalCode: e.target.value,
                            })
                          }
                          placeholder="10 رقمی"
                          className={inputClass}
                          dir="ltr"
                        />
                      </div>

                      <div>
                        <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                          نام گیرنده (اختیاری)
                        </label>
                        <input
                          type="text"
                          value={addressForm.receiverName}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              receiverName: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                          شماره تماس گیرنده
                        </label>
                        <input
                          type="tel"
                          value={addressForm.receiverPhone}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              receiverPhone: e.target.value,
                            })
                          }
                          placeholder="09xxxxxxxxx"
                          className={inputClass}
                          dir="ltr"
                        />
                      </div>

                      <div className="flex flex-col-reverse gap-2 pt-2 sm:col-span-2 sm:flex-row sm:justify-end">
                        <button
                          type="button"
                          onClick={() => setShowAddressModal(false)}
                          className="rounded-xl border border-violet-500/20 bg-white/40 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-white/70 in-[.dark]:border-white/10 in-[.dark]:bg-white/[0.04] in-[.dark]:text-gray-300 in-[.dark]:hover:bg-white/[0.08]"
                        >
                          انصراف
                        </button>

                        <button
                          type="submit"
                          disabled={addingAddress}
                          className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {addingAddress ? "در حال ثبت..." : "ذخیره آدرس"}
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {(userData?.addresses?.length ?? 0) === 0 ? (
                  <div
                    className={`rounded-2xl border border-dashed border-violet-500/25 py-14 text-center in-[.dark]:border-violet-500/20 ${secondaryText}`}
                  >
                    <HiOutlineLocationMarker className="mx-auto mb-3 text-5xl opacity-40 text-violet-500" />
                    <p>آدرسی ثبت نکرده‌اید.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {userData?.addresses?.map((addr) => (
                      <article
                        key={addr.id}
                        className={`${glassCard} p-5 hover:border-violet-400/60 transition-all`}
                      >
                        <TopLightBorder opacity="via-violet-400/50" />
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <span className="text-sm font-black text-violet-600 in-[.dark]:text-violet-400">
                            {addr.title}
                          </span>
                          <span className={`text-xs font-semibold ${secondaryText}`}>
                            {addr.city}
                          </span>
                        </div>

                        <p className="text-sm leading-7 text-gray-600 in-[.dark]:text-gray-300">
                          {addr.street}
                        </p>

                        {addr.postalCode && (
                          <p className={`mt-3 text-xs ${secondaryText}`}>
                            کد پستی: {addr.postalCode}
                          </p>
                        )}

                        {addr.receiverName && (
                          <p className={`mt-2 text-xs ${secondaryText}`}>
                            گیرنده: {addr.receiverName}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
