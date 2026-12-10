"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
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

  const glassCard =
    "rounded-3xl border border-white/70 bg-white/65 shadow-[0_20px_70px_-35px_rgba(15,23,42,0.28)] backdrop-blur-2xl in-[.dark]:border-white/10 in-[.dark]:bg-neutral-900/60 in-[.dark]:shadow-black/30";

  const inputClass =
    "w-full rounded-xl border border-white/70 bg-white/70 px-4 py-3 text-neutral-900 shadow-sm outline-none transition placeholder:text-neutral-400 focus:border-primary/50 focus:ring-4 focus:ring-primary/10 in-[.dark]:border-white/10 in-[.dark]:bg-neutral-950/40 in-[.dark]:text-neutral-100 in-[.dark]:placeholder:text-neutral-500";

  const secondaryText = "text-neutral-600 in-[.dark]:text-neutral-400";

  const decorativeBackground = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-sky-300/25 blur-3xl in-[.dark]:bg-sky-500/10" />
      <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-indigo-300/25 blur-3xl in-[.dark]:bg-indigo-500/10" />
      <div className="absolute left-1/3 top-1/3 h-64 w-64 rounded-full bg-violet-200/20 blur-3xl in-[.dark]:bg-violet-500/10" />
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
    fetchProfile();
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

      toast.success("از حساب خارج شدید");
      window.dispatchEvent(new Event("auth_state_changed"));
      window.location.href = "/";
    } catch (err) {
      window.location.href = "/";
    }
  };

  const tabButtonClass = (isActive) =>
    `flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-right font-medium transition duration-200 ${
      isActive
        ? "border-primary/30 bg-primary text-white shadow-lg shadow-primary/20"
        : "border-white/60 bg-white/45 text-neutral-700 hover:-translate-y-0.5 hover:bg-white/80 in-[.dark]:border-white/10 in-[.dark]:bg-white/[0.04] in-[.dark]:text-neutral-300 in-[.dark]:hover:bg-white/[0.08]"
    }`;

  if (loading) {
    <ProfilePageSkeleton />
  }

  if (notLoggedIn) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8 text-neutral-900 transition-colors in-[.dark]:text-neutral-100 sm:px-6 sm:py-12">
        <Toaster position="top-center" />
        {decorativeBackground}

        <div
          className={`${glassCard} relative w-full max-w-md p-8 text-center sm:p-10`}
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-primary/20 bg-primary/10 text-4xl text-primary shadow-inner">
            <HiOutlineUser />
          </div>

          <p className="mb-2 text-sm font-semibold text-primary">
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
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3.5 font-bold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-hover active:scale-[0.98]"
          >
            <HiOutlineLogin className="text-xl" />
            ورود به حساب کاربری
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-8 text-neutral-900 transition-colors in-[.dark]:text-neutral-100 sm:px-6 sm:py-12">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            "!rounded-2xl !border !border-white/60 !bg-white/85 !text-neutral-800 !shadow-xl !backdrop-blur-xl in-[.dark]:!border-white/10 in-[.dark]:!bg-neutral-900/90 in-[.dark]:!text-neutral-100",
          duration: 3500,
        }}
      />

      {decorativeBackground}

      <main className="relative mx-auto max-w-6xl">
        <header
          className={`${glassCard} mb-7 flex flex-col items-center justify-between gap-5 p-5 sm:flex-row sm:p-7`}
        >
          <div className="flex w-full items-center gap-4 sm:w-auto">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/15 to-sky-400/10 text-2xl font-bold text-primary shadow-inner">
              {userData?.name ? (
                userData.name[0].toUpperCase()
              ) : (
                <HiOutlineUser />
              )}
            </div>

            <div className="min-w-0">
              <p className="mb-1 text-xs font-semibold text-primary">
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
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-500/10 in-[.dark]:text-red-400 sm:w-auto"
          >
            <HiOutlineLogout className="text-lg" />
            خروج از حساب
          </button>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-7">
          <nav
            className={`${glassCard} h-fit space-y-2 p-3`}
            aria-label="تب‌های حساب کاربری"
          >
            <button
              type="button"
              onClick={() => setActiveTab("info")}
              className={tabButtonClass(activeTab === "info")}
            >
              <HiOutlineUser className="text-xl" />
              اطلاعات حساب
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("orders")}
              className={tabButtonClass(activeTab === "orders")}
            >
              <HiOutlineShoppingBag className="text-xl" />
              <span>
                سفارش‌های من ({userData?.orders?.length || 0})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("addresses")}
              className={tabButtonClass(activeTab === "addresses")}
            >
              <HiOutlineLocationMarker className="text-xl" />
              <span>
                آدرس‌های ثبت‌شده ({userData?.addresses?.length || 0})
              </span>
            </button>
          </nav>

          <section className={`${glassCard} min-w-0 p-5 sm:p-7 lg:col-span-3`}>
            {activeTab === "info" && (
              <div>
                <div className="mb-6 border-b border-neutral-200/70 pb-5 in-[.dark]:border-white/10">
                  <p className="mb-1 text-xs font-semibold text-primary">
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
                    <label className={`mb-2 block text-sm ${secondaryText}`}>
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
                    <label className={`mb-2 block text-sm ${secondaryText}`}>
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
                    <label className={`mb-2 block text-sm ${secondaryText}`}>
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
                    <label className={`mb-2 block text-sm ${secondaryText}`}>
                      شماره موبایل (غیرقابل تغییر)
                    </label>
                    <input
                      type="text"
                      disabled
                      value={userData?.phone || ""}
                      className="w-full cursor-not-allowed rounded-xl border border-neutral-200/70 bg-neutral-100/60 px-4 py-3 text-neutral-500 in-[.dark]:border-white/10 in-[.dark]:bg-white/[0.03] in-[.dark]:text-neutral-500"
                      dir="ltr"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full rounded-xl bg-primary px-5 py-3.5 font-bold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-52"
                  >
                    {saving ? "در حال ذخیره..." : "ذخیره تغییرات"}
                  </button>
                </form>
              </div>
            )}

            {activeTab === "orders" && (
              <div>
                <div className="mb-6 border-b border-neutral-200/70 pb-5 in-[.dark]:border-white/10">
                  <p className="mb-1 text-xs font-semibold text-primary">
                    خریدهای شما
                  </p>
                  <h2 className="text-xl font-black">تاریخچه سفارش‌ها</h2>
                </div>

                {(userData?.orders?.length ?? 0) === 0 ? (
                  <div
                    className={`rounded-2xl border border-dashed border-neutral-300/70 py-14 text-center in-[.dark]:border-white/10 ${secondaryText}`}
                  >
                    <HiOutlineShoppingBag className="mx-auto mb-3 text-5xl opacity-40" />
                    <p>هنوز سفارشی ثبت نکرده‌اید.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userData?.orders?.map((order) => (
                      <article
                        key={order.id}
                        className="rounded-2xl border border-white/70 bg-white/55 p-5 shadow-sm in-[.dark]:border-white/10 in-[.dark]:bg-white/[0.035]"
                      >
                        <div className="flex flex-col justify-between gap-3 border-b border-neutral-200/70 pb-4 text-sm in-[.dark]:border-white/10 sm:flex-row sm:items-center">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-bold text-primary">
                              سفارش #{order.id}
                            </span>
                            <span className="text-neutral-300 in-[.dark]:text-neutral-600">
                              |
                            </span>
                            <span className={secondaryText}>
                              {new Date(order.createdAt).toLocaleDateString(
                                "fa-IR"
                              )}
                            </span>
                          </div>

                          {order.status === "DELIVERED" ? (
                            <span className="inline-flex w-fit items-center gap-1 rounded-full bg-primary/10 px-3 py-1.5 text-xs text-primary">
                              <HiOutlineCheckCircle />
                              تحویل داده شده
                            </span>
                          ) : (
                            <span className="inline-flex w-fit items-center gap-1 rounded-full bg-amber-500/10 px-3 py-1.5 text-xs text-amber-700 in-[.dark]:text-amber-400">
                              <HiOutlineClock />
                              در حال پردازش
                            </span>
                          )}
                        </div>

                        <div className="flex flex-col justify-between gap-4 pt-4 sm:flex-row sm:items-center">
                          <p className="text-sm leading-7 text-neutral-700 in-[.dark]:text-neutral-300">
                            <span className="text-neutral-400 in-[.dark]:text-neutral-500">
                              آدرس تحویل:{" "}
                            </span>
                            {order.addressText}
                          </p>

                          <p className="shrink-0 font-bold text-primary">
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
                <div className="mb-6 flex flex-col justify-between gap-4 border-b border-neutral-200/70 pb-5 in-[.dark]:border-white/10 sm:flex-row sm:items-center">
                  <div>
                    <p className="mb-1 text-xs font-semibold text-primary">
                      محل‌های دریافت سفارش
                    </p>
                    <h2 className="text-xl font-black">آدرس‌های ثبت‌شده</h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAddressModal(true)}
                    className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-hover"
                  >
                    + افزودن آدرس جدید
                  </button>
                </div>

                {showAddressModal && (
                  <div className="mb-7 rounded-2xl border border-primary/15 bg-white/50 p-5 shadow-inner in-[.dark]:border-primary/20 in-[.dark]:bg-neutral-950/30 sm:p-6">
                    <div className="mb-5 flex items-center justify-between gap-3">
                      <h3 className="font-bold text-primary">
                        افزودن آدرس جدید
                      </h3>
                      <button
                        type="button"
                        onClick={() => setShowAddressModal(false)}
                        className={`text-sm transition hover:text-primary ${secondaryText}`}
                      >
                        بستن
                      </button>
                    </div>

                    <form
                      onSubmit={handleAddAddress}
                      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                    >
                      <div>
                        <label className={`mb-2 block text-xs ${secondaryText}`}>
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
                        <label className={`mb-2 block text-xs ${secondaryText}`}>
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
                        <label className={`mb-2 block text-xs ${secondaryText}`}>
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
                        <label className={`mb-2 block text-xs ${secondaryText}`}>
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
                        <label className={`mb-2 block text-xs ${secondaryText}`}>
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
                        <label className={`mb-2 block text-xs ${secondaryText}`}>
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
                          className="rounded-xl border border-neutral-200/80 bg-white/50 px-4 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-white/80 in-[.dark]:border-white/10 in-[.dark]:bg-white/[0.04] in-[.dark]:text-neutral-300 in-[.dark]:hover:bg-white/[0.08]"
                        >
                          انصراف
                        </button>

                        <button
                          type="submit"
                          disabled={addingAddress}
                          className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/20 transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {addingAddress ? "در حال ثبت..." : "ذخیره آدرس"}
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {(userData?.addresses?.length ?? 0) === 0 ? (
                  <div
                    className={`rounded-2xl border border-dashed border-neutral-300/70 py-14 text-center in-[.dark]:border-white/10 ${secondaryText}`}
                  >
                    <HiOutlineLocationMarker className="mx-auto mb-3 text-5xl opacity-40" />
                    <p>آدرسی ثبت نکرده‌اید.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {userData?.addresses?.map((addr) => (
                      <article
                        key={addr.id}
                        className="rounded-2xl border border-white/70 bg-white/55 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md in-[.dark]:border-white/10 in-[.dark]:bg-white/[0.035]"
                      >
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <span className="text-sm font-bold text-primary">
                            {addr.title}
                          </span>
                          <span className={`text-xs ${secondaryText}`}>
                            {addr.city}
                          </span>
                        </div>

                        <p className="text-sm leading-7 text-neutral-700 in-[.dark]:text-neutral-300">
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
