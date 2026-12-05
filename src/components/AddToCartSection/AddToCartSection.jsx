"use client";

import { useState } from "react";
import { toast, Toaster } from "react-hot-toast";
import { FaShoppingCart, FaShareAlt } from 'react-icons/fa';
import { useAddToCart } from "@/components/hooks/useCart";
import { useUser } from "@/components/hooks/useUser";

export default function AddToCartSection({ product }) {
    const [quantity, setQuantity] = useState(1);

    const { userId } = useUser();
    const { mutate: addToCart, isPending: isAdding } = useAddToCart();

    const addToCartHandler = () => {
        if (!product) return;

        if (!userId) {
            try {
                const existingCart = JSON.parse(localStorage.getItem("guest_cart")) || [];             
                const existingIndex = existingCart.findIndex(item => item.productId === product.id);

                if (existingIndex > -1) {
                    existingCart[existingIndex].quantity += quantity;
                } else {
                    existingCart.push({
                        productId: product.id,
                        name: product.name,
                        price: product.price,
                        img: product.img,
                        brand: product.brand,
                        quantity: quantity
                    });
                }

                localStorage.setItem("guest_cart", JSON.stringify(existingCart));
                window.dispatchEvent(new Event("guest_cart_updated"));
                
                toast.success("محصول با موفقیت به سبد خرید مهمان اضافه شد!");
            } catch (error) {
                console.error("Guest cart error:", error);
                toast.error("خطایی در افزودن محصول رخ داد");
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
            <Toaster position="top-center" reverseOrder={false} />

            {/* دکمه علاقه‌مندی شناور روی عکس یا اینجا */}
            <div className="flex gap-4 items-center">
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
                        onClick={() => setQuantity(prev => prev + 1)}
                        className="px-4 py-3 text-gray-600 in-[.dark]:text-gray-300 hover:bg-gray-200 in-[.dark]:hover:bg-gray-700 transition-colors"
                    >
                        +
                    </button>
                </div>

                {/* دکمه افزودن به سبد خرید */}
                <button 
                    onClick={addToCartHandler}
                    disabled={isAdding}
                    className="w-full flex-1 bg-primary hover:bg-primary-hover text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-indigo-600/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isAdding ? (
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                        <FaShoppingCart className="text-lg" />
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
