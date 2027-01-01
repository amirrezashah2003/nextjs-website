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

// استایل شیشه‌ای، مات و نئونی مطابق کل پروژه
const glassCard = `
  relative isolate rounded-3xl border transition-all duration-300 backdrop-blur-2xl
  border-violet-300/60 bg-white/40 shadow-[0_12px_40px_rgba(70,45,120,0.10),inset_0_1px_0_rgba(255,255,255,0.8)]
  in-[.dark]:border-violet-500/30 in-[.dark]:bg-[#100b20]/50 
  in-[.dark]:shadow-[0_16px_40px_rgba(0,0,0,0.4),0_0_28px_rgba(139,92,246,0.14),inset_0_1px_0_rgba(255,255,255,0.12)]
`;

const secondaryText = "text-gray-600 in-[.dark]:text-gray-400";

const inputClass = `
  w-full rounded-2xl border border-violet-200/70 bg-white/70 px-4 py-3 text-sm text-gray-900 
  shadow-sm outline-none transition placeholder:text-gray-400 
  focus:border-violet-500 focus:ring-4 focus:ring-violet-500/15 
  in-[.dark]:border-white/10 in-[.dark]:bg-black/40 in-[.dark]:text-white in-[.dark]:placeholder:text-gray-500
`;

const formatMoney = (value) => new Intl.NumberFormat("fa-IR").format(value);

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

  // دریافت اطلاعات محصولات
  const { data: productsData, isLoading: productsLoading } = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => {
      const res = await axios.get("/api/admin/products");
      return res.data.products;
    },
  });

  // دریافت اطلاعات کاربران
  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => {
      const res = await axios.get("/api/admin/users");
      return res.data.users;
    },
  });

  // ذخیره/ویرایش محصول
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
      toast.success(res.data?.message || "محصول با موفقیت ذخیره شد");
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
      closeProductModal();
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || "خطایی در ذخیره رخ داد");
    },
  });

  // حذف محصول
  const deleteProductMutation = useMutation({
    mutationFn: async (id) => axios.delete(`/api/admin/products?id=${id}`),
    onSuccess: () => {
      toast.success("محصول با موفقیت حذف شد");
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || "خطا در حذف محصول");
    },
  });

  // ویرایش کاربر
  const updateUserMutation = useMutation({
    mutationFn: async (formData) =>
      axios.put("/api/admin/users", {
        ...formData,
        id: editingUser.id,
      }),
    onSuccess: (res) => {
      toast.success(res.data?.message || "اطلاعات کاربر بروزرسانی شد");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      closeUserModal();
    },
    onError: (err) => {
      toast.error(err.response?.data?.error || "خطا در بروزرسانی کاربر");
    },
  });

  // حذف کاربر
  const deleteUserMutation = useMutation({
    mutationFn: async (id) => axios.delete(`/api/admin/users?id=${id}`),
    onSuccess: () => {
      toast.success("کاربر با موفقیت حذف شد");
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
      toast("تغییری ایجاد نشده است", { icon: "ℹ️" });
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
      toast("تغییری ایجاد نشده است", { icon: "ℹ️" });
      return;
    }
    updateUserMutation.mutate(userForm);
  };

  return (
    <div className="relative isolate min-h-screen px-4 py-8 text-gray-900 transition-colors duration-300 in-[.dark]:text-gray-100 sm:px-6 lg:px-8">
      {/* نورهای پس‌زمینه بدون اسکرول افقی */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-violet-600/15 blur-3xl in-[.dark]:bg-violet-600/20" />
        <div className="absolute -left-36 top-[30rem] h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl in-[.dark]:bg-fuchsia-600/15" />
      </div>

      <div className="mx-auto max-w-7xl">
        {/* هدر پنل و تب‌ها */}
        <header
          className={`${glassCard} mb-8 flex flex-col items-stretch justify-between gap-5 p-6 lg:flex-row lg:items-center`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/70 to-transparent"
          />

          <div>
            <h1 className="flex items-center gap-3 text-2xl font-black sm:text-3xl">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-600 in-[.dark]:text-violet-400">
                <FiShield size={22} />
              </span>
              پنل مدیریت هوشمند
            </h1>
            <p className={`mt-2 text-sm ${secondaryText}`}>
              کنترل جامع موجودی، کاتالوگ محصولات و لیست کاربران
            </p>
          </div>

          <div className="flex w-full gap-2 rounded-2xl border border-violet-500/20 bg-white/50 p-1.5 backdrop-blur-xl in-[.dark]:border-white/10 in-[.dark]:bg-black/30 sm:w-fit">
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={`flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
                activeTab === "products"
                  ? "bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                  : "text-gray-600 hover:text-gray-900 in-[.dark]:text-gray-400 in-[.dark]:hover:text-white"
              }`}
            >
              <FiBox />
              محصولات ({productsData?.length || 0})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("users")}
              className={`flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all ${
                activeTab === "users"
                  ? "bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                  : "text-gray-600 hover:text-gray-900 in-[.dark]:text-gray-400 in-[.dark]:hover:text-white"
              }`}
            >
              <FiUsers />
              کاربران ({usersData?.length || 0})
            </button>
          </div>
        </header>

        {/* بخش محصولات */}
        {activeTab === "products" && (
          <section className={`${glassCard} p-6`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent"
            />

            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="mb-1 text-xs font-bold text-violet-600 in-[.dark]:text-violet-400">
                  فهرست اقلام
                </p>
                <h2 className="text-xl font-black">مدیریت محصولات</h2>
              </div>

              <button
                type="button"
                onClick={handleOpenCreateProduct}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-700 px-5 py-2.5 text-sm font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.35)] transition-all hover:-translate-y-0.5 active:scale-95"
              >
                <FiPlus size={18} />
                افزودن محصول جدید
              </button>
            </div>

            {productsLoading ? (
              <div className="py-16 text-center">
                <div className="animate-spin inline-block rounded-full h-8 w-8 border-2 border-violet-500 border-t-transparent mb-2" />
                <p className={`text-sm ${secondaryText}`}>در حال فراخوانی محصولات...</p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-violet-500/20 bg-white/20 backdrop-blur-md in-[.dark]:border-white/10 in-[.dark]:bg-black/20">
                <table className="w-full min-w-[760px] text-right">
                  <thead>
                    <tr className="border-b border-violet-500/10 text-xs font-bold text-gray-500 in-[.dark]:text-gray-400">
                      <th className="px-5 py-4">تصویر</th>
                      <th className="px-5 py-4">نام محصول</th>
                      <th className="px-5 py-4">دسته‌بندی</th>
                      <th className="px-5 py-4">برند</th>
                      <th className="px-5 py-4">قیمت</th>
                      <th className="px-5 py-4 text-center">عملیات</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-violet-500/10 text-sm in-[.dark]:divide-white/5">
                    {productsData?.map((product) => (
                      <tr
                        key={product.id}
                        className="transition hover:bg-violet-500/[0.04]"
                      >
                        <td className="px-5 py-3">
                          <div className="relative h-12 w-12 rounded-xl overflow-hidden border border-violet-500/20 bg-white/60 in-[.dark]:bg-black/40">
                            <Image
                              src={product.img || "/placeholder.png"}
                              alt={product.name}
                              fill
                              sizes="48px"
                              className="object-contain p-1"
                            />
                          </div>
                        </td>

                        <td className="px-5 py-3 font-bold max-w-xs truncate">
                          {product.name}
                        </td>
                        <td className={`px-5 py-3 ${secondaryText}`}>
                          {product.category}
                        </td>
                        <td className={`px-5 py-3 ${secondaryText}`}>
                          {product.brand}
                        </td>
                        <td className="px-5 py-3 font-black text-violet-600 in-[.dark]:text-violet-400">
                          {formatMoney(BigInt(product.price || 0))} تومان
                        </td>

                        <td className="px-5 py-3 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleOpenEditProduct(product)}
                              className="rounded-xl p-2.5 text-blue-500 hover:bg-blue-500/10 transition-colors"
                              title="ویرایش محصول"
                            >
                              <FiEdit2 size={16} />
                            </button>

                            <button
                              type="button"
                              onClick={() => setPendingDelete({ type: "product", id: product.id })}
                              className="rounded-xl p-2.5 text-red-500 hover:bg-red-500/10 transition-colors"
                              title="حذف محصول"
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
                          className={`px-4 py-12 text-center text-sm ${secondaryText}`}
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
          <section className={`${glassCard} p-6`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent"
            />

            <div className="mb-6">
              <p className="mb-1 text-xs font-bold text-violet-600 in-[.dark]:text-violet-400">
                مدیریت دسترسی‌ها
              </p>
              <h2 className="text-xl font-black">لیست کاربران ثبت‌نام‌شده</h2>
            </div>

            {usersLoading ? (
              <div className="py-16 text-center">
                <div className="animate-spin inline-block rounded-full h-8 w-8 border-2 border-violet-500 border-t-transparent mb-2" />
                <p className={`text-sm ${secondaryText}`}>در حال بارگذاری کاربران...</p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-violet-500/20 bg-white/20 backdrop-blur-md in-[.dark]:border-white/10 in-[.dark]:bg-black/20">
                <table className="w-full min-w-[760px] text-right">
                  <thead>
                    <tr className="border-b border-violet-500/10 text-xs font-bold text-gray-500 in-[.dark]:text-gray-400">
                      <th className="px-5 py-4">شناسه</th>
                      <th className="px-5 py-4">نام کاربر</th>
                      <th className="px-5 py-4">شماره موبایل</th>
                      <th className="px-5 py-4">آدرس‌ها</th>
                      <th className="px-5 py-4">سفارشات</th>
                      <th className="px-5 py-4 text-center">عملیات</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-violet-500/10 text-sm in-[.dark]:divide-white/5">
                    {usersData?.map((user) => (
                      <tr
                        key={user.id}
                        className="transition hover:bg-violet-500/[0.04]"
                      >
                        <td className="px-5 py-3 font-mono">
                          {user.isAdmin ? (
                            <span className="rounded-lg bg-violet-600/20 text-violet-500 border border-violet-500/30 px-2.5 py-1 text-xs font-bold">
                              ادمین (#{user.id})
                            </span>
                          ) : (
                            `#${user.id}`
                          )}
                        </td>

                        <td className="px-5 py-3 font-semibold">
                          {user.name || "کاربر ناشناس"}
                        </td>
                        <td className="px-5 py-3 font-mono" dir="ltr">{user.phone}</td>
                        <td className="px-5 py-3">
                          {user._count?.addresses || 0}
                        </td>
                        <td className="px-5 py-3">
                          {user._count?.orders || 0}
                        </td>

                        <td className="px-5 py-3 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              disabled={user.isAdmin}
                              onClick={() => handleOpenEditUser(user)}
                              className="rounded-xl p-2.5 text-blue-500 hover:bg-blue-500/10 transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
                              title="ویرایش کاربر"
                            >
                              <FiEdit2 size={16} />
                            </button>

                            <button
                              type="button"
                              disabled={user.isAdmin}
                              onClick={() => setPendingDelete({ type: "user", id: user.id })}
                              className="rounded-xl p-2.5 text-red-500 hover:bg-red-500/10 transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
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
                          className={`px-4 py-12 text-center text-sm ${secondaryText}`}
                        >
                          کاربری یافت نشد.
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
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-sm">
          <div
            className={`${glassCard} my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8`}
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <h3 className="text-xl font-black">
                {editingProduct ? "ویرایش کالا" : "افزودن کالای جدید"}
              </h3>

              <button
                type="button"
                onClick={closeProductModal}
                className="rounded-xl p-2 text-gray-500 hover:bg-violet-500/10 hover:text-gray-900 in-[.dark]:hover:text-white transition-colors"
                aria-label="بستن"
              >
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmitProductForm} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className={`mb-2 block text-xs font-semibold ${secondaryText}`}>نام محصول</label>
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-xs font-semibold ${secondaryText}`}>دسته‌بندی</label>
                  <input
                    type="text"
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-xs font-semibold ${secondaryText}`}>برند</label>
                  <input
                    type="text"
                    value={productForm.brand}
                    onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-xs font-semibold ${secondaryText}`}>مدل</label>
                  <input
                    type="text"
                    value={productForm.model}
                    onChange={(e) => setProductForm({ ...productForm, model: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-xs font-semibold ${secondaryText}`}>قیمت (تومان)</label>
                  <input
                    type="number"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-xs font-semibold ${secondaryText}`}>مسیر عکس</label>
                  <input
                    type="text"
                    value={productForm.img}
                    onChange={(e) => setProductForm({ ...productForm, img: e.target.value })}
                    className={inputClass}
                    dir="ltr"
                    placeholder="/images/products/..."
                  />
                </div>
              </div>

              <div>
                <label className={`mb-2 block text-xs font-semibold ${secondaryText}`}>مشخصات فنی</label>
                <textarea
                  rows={3}
                  value={productForm.info}
                  onChange={(e) => setProductForm({ ...productForm, info: e.target.value })}
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-violet-500/15 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeProductModal}
                  className="rounded-xl border border-violet-500/20 px-5 py-2.5 text-sm font-semibold hover:bg-violet-500/10 transition-colors"
                >
                  انصراف
                </button>

                <button
                  type="submit"
                  disabled={saveProductMutation.isPending}
                  className="rounded-xl bg-violet-600 hover:bg-violet-700 px-6 py-2.5 text-sm font-bold text-white shadow-[0_0_15px_rgba(139,92,246,0.35)] transition-all disabled:opacity-50"
                >
                  {saveProductMutation.isPending ? "در حال ذخیره..." : "ذخیره تغییرات"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* مودال کاربر */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div className={`${glassCard} w-full max-w-md p-6 sm:p-8`}>
            <div className="mb-6 flex items-center justify-between gap-4">
              <h3 className="text-xl font-black">ویرایش مشخصات کاربر</h3>
              <button
                type="button"
                onClick={closeUserModal}
                className="rounded-xl p-2 text-gray-500 hover:bg-violet-500/10 hover:text-gray-900 in-[.dark]:hover:text-white transition-colors"
              >
                <FiX size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmitUserForm} className="space-y-4">
              <div>
                <label className={`mb-2 block text-xs font-semibold ${secondaryText}`}>نام و نام خانوادگی</label>
                <input
                  type="text"
                  value={userForm.name}
                  onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={`mb-2 block text-xs font-semibold ${secondaryText}`}>شماره تماس</label>
                <input
                  type="text"
                  value={userForm.phone}
                  onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                  required
                  className={inputClass}
                  dir="ltr"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-violet-500/15 pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeUserModal}
                  className="rounded-xl border border-violet-500/20 px-5 py-2.5 text-sm font-semibold hover:bg-violet-500/10 transition-colors"
                >
                  انصراف
                </button>

                <button
                  type="submit"
                  disabled={updateUserMutation.isPending}
                  className="rounded-xl bg-violet-600 hover:bg-violet-700 px-6 py-2.5 text-sm font-bold text-white shadow-[0_0_15px_rgba(139,92,246,0.35)] transition-all disabled:opacity-50"
                >
                  {updateUserMutation.isPending ? "در حال ثبت..." : "ثبت ویرایش"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* دیالوگ تأیید حذف */}
      {pendingDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
          <section
            role="alertdialog"
            aria-modal="true"
            className={`${glassCard} w-full max-w-sm p-6 text-center`}
          >
            <h2 className="text-lg font-black text-red-500 mb-2">تأیید عملیات حذف</h2>
            <p className={`text-sm ${secondaryText} leading-relaxed`}>
              {pendingDelete.type === "product"
                ? "آیا از حذف کامل این محصول اطمینان دارید؟ این عمل غیرقابل بازگشت است."
                : "آیا از حذف این کاربر و سوابق آن مطمئن هستید؟"}
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="rounded-xl border border-violet-500/20 px-4 py-2 text-sm font-semibold hover:bg-violet-500/10 transition-colors"
              >
                انصراف
              </button>
              <button
                type="button"
                onClick={() => {
                  if (pendingDelete.type === "product") deleteProductMutation.mutate(pendingDelete.id);
                  else deleteUserMutation.mutate(pendingDelete.id);
                  setPendingDelete(null);
                }}
                className="rounded-xl bg-red-600 hover:bg-red-700 px-5 py-2 text-sm font-bold text-white shadow-md transition-all"
              >
                بله، حذف کن
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
