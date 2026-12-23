"use client";

import { useState } from "react";
import Image from "next/image";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import {
  FiBox,
  FiUsers,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiX,
  FiShield,
} from "react-icons/fi";
import toast from "react-hot-toast";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("products");

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    category: "",
    brand: "",
    model: "",
    name: "",
    price: "",
    info: "",
    img: "",
  });

  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [userForm, setUserForm] = useState({ name: "", phone: "" });

  const [originalProductForm, setOriginalProductForm] = useState(null);
  const [originalUserForm, setOriginalUserForm] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  const queryClient = useQueryClient();

  const glassCard =
    "rounded-3xl border border-white/70 bg-white/65 shadow-[0_20px_70px_-35px_rgba(15,23,42,0.28)] backdrop-blur-2xl in-[.dark]:border-white/10 in-[.dark]:bg-neutral-900/60 in-[.dark]:shadow-black/30";

  const secondaryText = "text-neutral-600 in-[.dark]:text-neutral-400";

  const inputClass =
    "w-full rounded-xl border border-white/70 bg-white/70 px-4 py-3 text-sm text-neutral-900 shadow-sm outline-none transition placeholder:text-neutral-400 focus:border-primary/50 focus:ring-4 focus:ring-primary/10 in-[.dark]:border-white/10 in-[.dark]:bg-neutral-950/40 in-[.dark]:text-neutral-100 in-[.dark]:placeholder:text-neutral-500";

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

  const { data: productsData, isLoading: productsLoading } = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => {
      const res = await axios.get("/api/admin/products");
      return res.data.products;
    },
  });

  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => {
      const res = await axios.get("/api/admin/users");
      return res.data.users;
    },
  });

  const saveProductMutation = useMutation({
    mutationFn: async (formData) => {
      if (editingProduct) {
        return axios.put("/api/admin/products", {
          ...formData,
          id: editingProduct.id,
        });
      }

      return axios.post("/api/admin/products", formData);
    },
    onSuccess: (res) => {
      toast.success(res.data.message || "عملیات موفقیت‌آمیز بود");
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      closeProductModal();
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || "خطایی رخ داد");
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (id) => axios.delete(`/api/admin/products?id=${id}`),
    onSuccess: () => {
      toast.success("محصول با موفقیت حذف شد.");
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || "خطا در حذف محصول");
    },
  });

  const updateUserMutation = useMutation({
    mutationFn: async (formData) =>
      axios.put("/api/admin/users", {
        ...formData,
        id: editingUser.id,
      }),
    onSuccess: (res) => {
      toast.success(res.data.message || "کاربر بروزرسانی شد");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      closeUserModal();
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || "خطا در بروزرسانی کاربر");
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: async (id) => axios.delete(`/api/admin/users?id=${id}`),
    onSuccess: () => {
      toast.success("کاربر با موفقیت حذف شد.");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || "خطا در حذف کاربر");
    },
  });

  const handleOpenCreateProduct = () => {
    setEditingProduct(null);
    setProductForm({
      category: "",
      brand: "",
      model: "",
      name: "",
      price: "",
      info: "",
      img: "",
    });
    setOriginalProductForm(null);
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (product) => {
    setEditingProduct(product);

    const formData = {
      category: product.category || "",
      brand: product.brand || "",
      model: product.model || "",
      name: product.name || "",
      price: product.price || "",
      info: product.info || "",
      img: product.img || "",
    };

    setProductForm(formData);
    setOriginalProductForm({ ...formData });
    setIsProductModalOpen(true);
  };

  const closeProductModal = () => {
    setIsProductModalOpen(false);
    setEditingProduct(null);
    setOriginalProductForm(null);
  };

  const hasProductFormChanged = () => {
    if (!originalProductForm) return true;

    return Object.keys(originalProductForm).some(
      (key) => originalProductForm[key] !== (productForm[key] || "")
    );
  };

  const handleSubmitProductForm = (e) => {
    e.preventDefault();

    if (editingProduct && !hasProductFormChanged()) {
      toast("هیچ تغییری ایجاد نشده است", { icon: "ℹ️" });
      return;
    }

    saveProductMutation.mutate(productForm);
  };

  const handleOpenEditUser = (user) => {
    setEditingUser(user);

    const formData = {
      name: user.name || "",
      phone: user.phone || "",
    };

    setUserForm(formData);
    setOriginalUserForm({ ...formData });
    setIsUserModalOpen(true);
  };

  const closeUserModal = () => {
    setIsUserModalOpen(false);
    setEditingUser(null);
    setOriginalUserForm(null);
  };

  const hasUserFormChanged = () => {
    if (!originalUserForm) return true;

    return Object.keys(originalUserForm).some(
      (key) => originalUserForm[key] !== (userForm[key] || "")
    );
  };

  const handleSubmitUserForm = (e) => {
    e.preventDefault();

    if (editingUser && !hasUserFormChanged()) {
      toast("هیچ تغییری ایجاد نشده است", { icon: "ℹ️" });
      return;
    }

    updateUserMutation.mutate(userForm);
  };

  const tabButtonClass = (isActive) =>
    `flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all sm:px-5 ${
      isActive
        ? "bg-primary text-white shadow-lg shadow-primary/20"
        : "text-neutral-600 hover:bg-white/60 hover:text-neutral-900 in-[.dark]:text-neutral-300 in-[.dark]:hover:bg-white/[0.06] in-[.dark]:hover:text-white"
    }`;

  const actionButtonClass =
    "rounded-xl p-2 transition hover:-translate-y-0.5";

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-6 text-neutral-900 transition-colors in-[.dark]:text-neutral-100 sm:px-6 sm:py-8">
      {decorativeBackground}

      <div className="relative mx-auto max-w-7xl">
        {/* هدر و تب‌ها */}
        <header
          className={`${glassCard} mb-7 flex flex-col items-stretch justify-between gap-5 p-5 sm:p-6 lg:flex-row lg:items-center`}
        >
          <div>
            <h1 className="flex items-center gap-3 text-2xl font-black sm:text-3xl">
              <FiShield className="text-primary" />
              پنل مدیریت ادمین
            </h1>
            <p className={`mt-2 text-sm ${secondaryText}`}>
              مدیریت محصولات، سفارشات و کاربران فروشگاه
            </p>
          </div>

          <div className="flex w-full gap-2 rounded-2xl border border-white/60 bg-white/40 p-1.5 backdrop-blur-xl in-[.dark]:border-white/10 in-[.dark]:bg-white/[0.03] sm:w-fit">
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={tabButtonClass(activeTab === "products")}
            >
              <FiBox />
              محصولات ({productsData?.length || 0})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("users")}
              className={tabButtonClass(activeTab === "users")}
            >
              <FiUsers />
              کاربران ({usersData?.length || 0})
            </button>
          </div>
        </header>

        {/* بخش محصولات */}
        {activeTab === "products" && (
          <section className={`${glassCard} min-w-0 p-4 sm:p-6`}>
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="mb-1 text-xs font-semibold text-primary">
                  مدیریت فروشگاه
                </p>
                <h2 className="text-xl font-black">لیست محصولات</h2>
              </div>

              <button
                type="button"
                onClick={handleOpenCreateProduct}
                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-hover"
              >
                <FiPlus size={18} />
                افزودن محصول جدید
              </button>
            </div>

            {productsLoading ? (
              <div className={`py-12 text-center text-sm ${secondaryText}`}>
                در حال بارگذاری محصولات...
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-white/60 bg-white/35 backdrop-blur-xl in-[.dark]:border-white/10 in-[.dark]:bg-neutral-950/20">
                <table className="w-full min-w-[760px] border-collapse text-right">
                  <thead>
                    <tr className="border-b border-neutral-200/70 text-sm text-neutral-500 in-[.dark]:border-white/10 in-[.dark]:text-neutral-400">
                      <th className="px-4 py-3.5">تصویر</th>
                      <th className="px-4 py-3.5">نام محصول</th>
                      <th className="px-4 py-3.5">دسته‌بندی</th>
                      <th className="px-4 py-3.5">برند</th>
                      <th className="px-4 py-3.5">قیمت (تومان)</th>
                      <th className="px-4 py-3.5 text-center">عملیات</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-neutral-200/60 text-sm in-[.dark]:divide-white/[0.07]">
                    {productsData?.map((product) => (
                      <tr
                        key={product.id}
                        className="transition hover:bg-white/45 in-[.dark]:hover:bg-white/[0.04]"
                      >
                        <td className="px-4 py-3">
                          <Image
                            src={product.img || "/placeholder.png"}
                            alt={product.name}
                            width={48}
                            height={48}
                            className="h-12 w-12 rounded-xl border border-white/70 object-cover shadow-sm in-[.dark]:border-white/10"
                          />
                        </td>

                        <td className="px-4 py-3 font-semibold">
                          {product.name}
                        </td>
                        <td className={`px-4 py-3 ${secondaryText}`}>
                          {product.category}
                        </td>
                        <td className={`px-4 py-3 ${secondaryText}`}>
                          {product.brand}
                        </td>
                        <td className="px-4 py-3 font-medium">
                          {new Intl.NumberFormat("fa-IR").format(BigInt(product.price || 0))}
                        </td>

                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleOpenEditProduct(product)}
                              className={`${actionButtonClass} bg-blue-500/10 text-blue-600 hover:bg-blue-500/15 in-[.dark]:text-blue-400`}
                              title="ویرایش"
                            >
                              <FiEdit2 size={16} />
                            </button>

                            <button
                              type="button"
                              onClick={() => setPendingDelete({ type: "product", id: product.id })}
                              className={`${actionButtonClass} bg-red-500/10 text-red-600 hover:bg-red-500/15 in-[.dark]:text-red-400`}
                              title="حذف"
                            >
                              <FiTrash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {!productsData?.length && (
                      <tr>
                        <td
                          colSpan={6}
                          className={`px-4 py-12 text-center ${secondaryText}`}
                        >
                          محصولی برای نمایش وجود ندارد.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* بخش کاربران */}
        {activeTab === "users" && (
          <section className={`${glassCard} min-w-0 p-4 sm:p-6`}>
            <div className="mb-6">
              <p className="mb-1 text-xs font-semibold text-primary">
                مدیریت حساب‌ها
              </p>
              <h2 className="text-xl font-black">
                لیست کاربران ثبت‌نام‌شده
              </h2>
            </div>

            {usersLoading ? (
              <div className={`py-12 text-center text-sm ${secondaryText}`}>
                در حال بارگذاری کاربران...
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-white/60 bg-white/35 backdrop-blur-xl in-[.dark]:border-white/10 in-[.dark]:bg-neutral-950/20">
                <table className="w-full min-w-[760px] border-collapse text-right">
                  <thead>
                    <tr className="border-b border-neutral-200/70 text-sm text-neutral-500 in-[.dark]:border-white/10 in-[.dark]:text-neutral-400">
                      <th className="px-4 py-3.5">شناسه</th>
                      <th className="px-4 py-3.5">نام کاربر</th>
                      <th className="px-4 py-3.5">شماره تماس</th>
                      <th className="px-4 py-3.5">تعداد آدرس‌ها</th>
                      <th className="px-4 py-3.5">تعداد سفارشات</th>
                      <th className="px-4 py-3.5 text-center">عملیات</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-neutral-200/60 text-sm in-[.dark]:divide-white/[0.07]">
                    {usersData?.map((user) => (
                      <tr
                        key={user.id}
                        className="transition hover:bg-white/45 in-[.dark]:hover:bg-white/[0.04]"
                      >
                        <td className="px-4 py-3 font-mono">
                          {user.isAdmin ? (
                            <span className="rounded-lg bg-primary px-2.5 py-1.5 text-xs font-bold text-white shadow-sm">
                              ادمین کل (#{user.id})
                            </span>
                          ) : (
                            `#${user.id}`
                          )}
                        </td>

                        <td className="px-4 py-3 font-semibold">
                          {user.name || "بدون نام"}
                        </td>
                        <td className="px-4 py-3 font-mono">{user.phone}</td>
                        <td className="px-4 py-3">
                          {user._count?.addresses || 0}
                        </td>
                        <td className="px-4 py-3">
                          {user._count?.orders || 0}
                        </td>

                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              disabled={user.isAdmin}
                              onClick={() => handleOpenEditUser(user)}
                              className={`${actionButtonClass} bg-blue-500/10 text-blue-600 hover:bg-blue-500/15 in-[.dark]:text-blue-400`}
                              title="ویرایش کاربر"
                            >
                              <FiEdit2 size={16} />
                            </button>

                            <button
                                type="button"
                                disabled={user.isAdmin}
                                onClick={() => setPendingDelete({ type: "user", id: user.id })}
                                className={`${actionButtonClass} bg-red-500/10 text-red-600 hover:bg-red-500/15 in-[.dark]:text-red-400`}
                                title="حذف کاربر"
                              >
                                <FiTrash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {!usersData?.length && (
                      <tr>
                        <td
                          colSpan={6}
                          className={`px-4 py-12 text-center ${secondaryText}`}
                        >
                          کاربری برای نمایش وجود ندارد.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>

      {/* مودال محصول */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-neutral-950/40 p-4 backdrop-blur-md">
          <div
            className={`${glassCard} my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto p-5 sm:p-7`}
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="mb-1 text-xs font-semibold text-primary">
                  مدیریت محصولات
                </p>
                <h3 className="text-xl font-black">
                  {editingProduct ? "ویرایش محصول" : "افزودن محصول جدید"}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeProductModal}
                className="rounded-xl border border-white/60 bg-white/50 p-2 text-neutral-500 transition hover:bg-white/80 hover:text-neutral-800 in-[.dark]:border-white/10 in-[.dark]:bg-white/[0.04] in-[.dark]:text-neutral-300 in-[.dark]:hover:bg-white/[0.08] in-[.dark]:hover:text-white"
                aria-label="بستن"
              >
                <FiX size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmitProductForm} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                    نام محصول
                  </label>
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) =>
                      setProductForm({ ...productForm, name: e.target.value })
                    }
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                    دسته‌بندی
                  </label>
                  <input
                    type="text"
                    value={productForm.category}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        category: e.target.value,
                      })
                    }
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                    برند
                  </label>
                  <input
                    type="text"
                    value={productForm.brand}
                    onChange={(e) =>
                      setProductForm({ ...productForm, brand: e.target.value })
                    }
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                    مدل
                  </label>
                  <input
                    type="text"
                    value={productForm.model}
                    onChange={(e) =>
                      setProductForm({ ...productForm, model: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                    قیمت (تومان)
                  </label>
                  <input
                    type="number"
                    value={productForm.price}
                    onChange={(e) =>
                      setProductForm({ ...productForm, price: e.target.value })
                    }
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                    لینک تصویر
                  </label>
                  <input
                    type="text"
                    value={productForm.img}
                    onChange={(e) =>
                      setProductForm({ ...productForm, img: e.target.value })
                    }
                    className={inputClass}
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                  توضیحات مشخصات
                </label>
                <textarea
                  rows={3}
                  value={productForm.info}
                  onChange={(e) =>
                    setProductForm({ ...productForm, info: e.target.value })
                  }
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-neutral-200/70 pt-5 in-[.dark]:border-white/10 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeProductModal}
                  className="rounded-xl border border-white/60 bg-white/50 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-white/80 in-[.dark]:border-white/10 in-[.dark]:bg-white/[0.04] in-[.dark]:text-neutral-300 in-[.dark]:hover:bg-white/[0.08]"
                >
                  انصراف
                </button>

                <button
                  type="submit"
                  disabled={saveProductMutation.isPending}
                  className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saveProductMutation.isPending
                    ? "در حال ذخیره..."
                    : "ذخیره محصول"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* مودال کاربر */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/40 p-4 backdrop-blur-md">
          <div className={`${glassCard} w-full max-w-md p-5 sm:p-7`}>
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="mb-1 text-xs font-semibold text-primary">
                  مدیریت حساب‌ها
                </p>
                <h3 className="text-xl font-black">
                  ویرایش اطلاعات کاربر
                </h3>
              </div>

              <button
                type="button"
                onClick={closeUserModal}
                className="rounded-xl border border-white/60 bg-white/50 p-2 text-neutral-500 transition hover:bg-white/80 hover:text-neutral-800 in-[.dark]:border-white/10 in-[.dark]:bg-white/[0.04] in-[.dark]:text-neutral-300 in-[.dark]:hover:bg-white/[0.08] in-[.dark]:hover:text-white"
                aria-label="بستن"
              >
                <FiX size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmitUserForm} className="space-y-4">
              <div>
                <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                  نام و نام خانوادگی
                </label>
                <input
                  type="text"
                  value={userForm.name}
                  onChange={(e) =>
                    setUserForm({ ...userForm, name: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className={`mb-2 block text-xs font-medium ${secondaryText}`}>
                  شماره تماس
                </label>
                <input
                  type="text"
                  value={userForm.phone}
                  onChange={(e) =>
                    setUserForm({ ...userForm, phone: e.target.value })
                  }
                  required
                  className={inputClass}
                  dir="ltr"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-neutral-200/70 pt-5 in-[.dark]:border-white/10 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeUserModal}
                  className="rounded-xl border border-white/60 bg-white/50 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-white/80 in-[.dark]:border-white/10 in-[.dark]:bg-white/[0.04] in-[.dark]:text-neutral-300 in-[.dark]:hover:bg-white/[0.08]"
                >
                  انصراف
                </button>

                <button
                  type="submit"
                  disabled={updateUserMutation.isPending}
                  className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {updateUserMutation.isPending
                    ? "در حال بروزرسانی..."
                    : "بروزرسانی کاربر"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {pendingDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-neutral-950/45 p-4 backdrop-blur-sm" role="presentation">
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            className={`${glassCard} w-full max-w-sm p-6`}
          >
            <h2 id="delete-dialog-title" className="text-lg font-bold">تأیید حذف</h2>
            <p className={`mt-2 text-sm leading-7 ${secondaryText}`}>
              {pendingDelete.type === "product" ? "از حذف این محصول مطمئن هستید؟" : "از حذف این کاربر مطمئن هستید؟"}
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setPendingDelete(null)} className="rounded-xl border border-white/60 bg-white/50 px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-white/80 in-[.dark]:border-white/10 in-[.dark]:bg-white/[0.04] in-[.dark]:text-neutral-300 in-[.dark]:hover:bg-white/[0.08]">
                انصراف
              </button>
              <button
                type="button"
                onClick={() => {
                  if (pendingDelete.type === "product") deleteProductMutation.mutate(pendingDelete.id);
                  else deleteUserMutation.mutate(pendingDelete.id);
                  setPendingDelete(null);
                }}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                حذف
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
