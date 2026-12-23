"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import { FaShoppingCart, FaShareAlt } from 'react-icons/fa';
import { useAddToCart } from "@/components/hooks/useCart";
import { addToGuestCart } from "@/utils/guestCart";
import { useUser } from "@/components/hooks/useUser";

export default function AddToCartSection({ product }) {
    const [quantity, setQuantity] = useState(1);

    const { userId, isLoading } = useUser();
    const { mutate: addToCart, isPending: isAdding } = useAddToCart();

    const addToCartHandler = () => {
        if (!product) return;

        if (!userId) {
            try {
                if (!addToGuestCart(product, quantity)) {
                    toast.error("سقف سبد خرید ۱۰۰ محصول و از هر محصول ۹۹ عدد است.");
                    return;
                }
                toast.success("محصول با موفقیت به سبد خرید مهمان اضافه شد!");
            } catch (error) {
                console.error("Guest cart error:", error);
                toast.error(err.response?.data?.error || "خطایی در افزودن محصول رخ داد");
            }
            return;
        }

        addToCart({
            userId: userId,
            productId: product.id, 
            quantity: quantity
        }, {
            onSuccess: () => {
                toast.success("محصول با موفقیت به سبد خرید اضافه شد!");
            },
            onError: (err) => {
                toast.error("خطایی در افزودن محصول رخ داد");
                console.error(err);
            }
        });
    };

    return (
        <div className="space-y-4">
            {/* دکمه علاقه‌مندی شناور روی عکس یا اینجا */}
            <div className="flex gap-2 sm:gap-4 items-center">
                {/* کنترلر تعداد */}
                <div className="flex items-center border border-gray-200 in-[.dark]:border-gray-700 rounded-xl overflow-hidden bg-gray-50 in-[.dark]:bg-gray-800">
                    <button 
                        onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                        className="px-4 py-3 text-gray-600 in-[.dark]:text-gray-300 hover:bg-gray-200 in-[.dark]:hover:bg-gray-700 transition-colors"
                    >
                        -
                    </button>
                    <span className="px-4 font-bold text-gray-900 in-[.dark]:text-white">{quantity}</span>
                    <button 
                        onClick={() => setQuantity(prev => Math.min(99, prev + 1))}
                        className="px-4 py-3 text-gray-600 in-[.dark]:text-gray-300 hover:bg-gray-200 in-[.dark]:hover:bg-gray-700 transition-colors"
                    >
                        +
                    </button>
                </div>

                {/* دکمه افزودن به سبد خرید */}
                <button 
                    onClick={addToCartHandler}
                    disabled={isAdding || isLoading}
                    className="w-full flex-1 bg-primary hover:bg-primary-hover text-white font-bold h-[48px] sm:h-auto p-2  sm:py-4 sm:px-6 rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-indigo-600/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isAdding ? (
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                        <FaShoppingCart className="text-lg hidden sm:inline" />
                    )}
                    {isAdding ? "در حال افزودن..." : "افزودن به سبد خرید"}
                </button>

                {/* دکمه اشتراک‌گذاری */}
                <button 
                    className="p-4 border border-gray-200 in-[.dark]:border-gray-700 rounded-xl text-gray-600 in-[.dark]:text-gray-300 hover:bg-gray-200 in-[.dark]:hover:bg-gray-800 transition-colors"
                    aria-label="اشتراک گذاری"
                >
                    <FaShareAlt className="text-lg" />
                </button>
            </div>
        </div>
    );
}
