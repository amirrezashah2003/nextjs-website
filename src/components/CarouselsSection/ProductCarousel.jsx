'use client';
import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Image from 'next/image';
import Link from 'next/link';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';

import 'swiper/css';

export default function ProductCarousel({ title, initialData = [] }) {
    const swiperRef = useRef(null);
    const [isLocked, setIsLocked] = useState(false);

    const updateLockStatus = (swiper) => {
        setIsLocked(swiper.isLocked);
    };

    return (
        /* کانتینر اصلی: مات، شفاف و هماهنگ با استایل سکشن دسته‌بندی‌ها */
        <div className="home-section-surface relative isolate my-16 rounded-2xl p-4 sm:p-6 backdrop-blur-2xl transition-colors duration-300
            bg-[#080516]/10 border border-violet-500/30 shadow-[0_0_35px_-8px_rgba(139,92,246,0.35)]
            in-[.light]:bg-white/5 in-[.light]:border-violet-200 in-[.light]:shadow-[0_10px_30px_-5px_rgba(139,92,246,0.1)]"
        >
            {/* تیتر بخش با نشانگر نوری هماهنگ با سکشن */}
            <div className="flex items-center gap-3 mb-6">
                <span className="w-1.5 h-6 rounded-full bg-violet-600 in-[.light]:bg-violet-500 shadow-[0_0_12px_#a855f7]" />
                <h2 className="text-xl sm:text-2xl font-bold tracking-wide transition-colors
                    text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]
                    in-[.light]:text-gray-800 in-[.light]:drop-shadow-none"
                >
                    {title}
                </h2>
            </div>
            
            <div className="relative group">
                <Swiper
                    dir="rtl"
                    modules={[Navigation]}
                    speed={600}
                    grabCursor={true}
                    onSwiper={(swiper) => {
                        swiperRef.current = swiper;
                        updateLockStatus(swiper);
                    }}
                    onResize={updateLockStatus}
                    onSlideChange={updateLockStatus}
                    watchOverflow={true}
                    spaceBetween={16}
                    slidesPerView={1}
                    breakpoints={{
                        500: { slidesPerView: 2, spaceBetween: 16 },
                        768: { slidesPerView: 3, spaceBetween: 18 },
                        1024: { slidesPerView: 4, spaceBetween: 18 },
                    }}
                    className="mySwiper !py-3"
                >
                    {initialData.map((product) => (
                        <SwiperSlide key={product.id}>
                            <div className="interactive-lift flex h-84 flex-col justify-between rounded-2xl p-4 transition-all duration-300 backdrop-blur-md hover:-translate-y-1
                                bg-[#0d0922]/45 border border-violet-500/25 shadow-[0_0_15px_-4px_rgba(139,92,246,0.2)] hover:border-violet-400 hover:shadow-[0_0_25px_-2px_rgba(168,85,247,0.45)]
                                in-[.light]:bg-white/40 in-[.light]:border-violet-100 in-[.light]:shadow-[0_4px_12px_rgba(0,0,0,0.03)] in-[.light]:hover:border-violet-300 in-[.light]:hover:shadow-[0_8px_25px_rgba(139,92,246,0.15)]"
                            >
                                <div className="relative w-full h-44 md:h-48 overflow-hidden rounded-lg flex items-center justify-center p-2 transition-colors
                                    bg-[#070414]/20
                                    in-[.light]:bg-violet-100/20"
                                >
                                    <Link href={`/product/${product.id}`} className="w-full h-full relative block">
                                        <Image 
                                            src={product.img} 
                                            alt={product.name} 
                                            fill 
                                            className="object-contain transition-transform duration-300 hover:scale-105"
                                        />
                                    </Link>
                                </div>

                                <div className="mt-3 flex flex-col gap-2">
                                    <h3 className="font-medium text-sm sm:text-base line-clamp-2 transition-colors
                                        text-gray-200 hover:text-violet-300
                                        in-[.light]:text-gray-700 in-[.light]:hover:text-violet-600"
                                    >
                                        {product.name}
                                    </h3>
                                    <p className="font-bold text-sm sm:text-base text-left ltr font-sans transition-colors
                                        text-violet-400 drop-shadow-[0_0_8px_rgba(167,139,250,0.4)]
                                        in-[.light]:text-violet-600 in-[.light]:drop-shadow-none"
                                    >
                                        {new Intl.NumberFormat('fa-IR').format(product.price)}{' '}
                                        <span className="text-xs font-normal text-gray-400 in-[.light]:text-gray-500">
                                            تومان
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* دکمه‌های ناوبری فقط زمانی که اسلایدر قفل نباشد */}
                {!isLocked && initialData.length > 1 && (
                    <>
                        {/* دکمه اسلاید بعدی (سمت چپ در رابط RTL) */}
                        <button
                            onClick={() => swiperRef.current?.slideNext(600)}
                            className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full backdrop-blur-md transition-all duration-300
                                bg-[#0d0824]/80 hover:bg-violet-600 border border-violet-500/40 hover:border-violet-300 text-violet-200 hover:text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]
                                in-[.light]:bg-white/90 in-[.light]:hover:bg-violet-600 in-[.light]:border-violet-200 in-[.light]:text-violet-700 in-[.light]:hover:text-white in-[.light]:shadow-md"
                            aria-label="Next slide"
                        >
                            <IoChevronBack size={20} />
                        </button>

                        {/* دکمه اسلاید قبلی (سمت راست در رابط RTL) */}
                        <button
                            onClick={() => swiperRef.current?.slidePrev(600)} 
                            className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full backdrop-blur-md transition-all duration-300
                                bg-[#0d0824]/80 hover:bg-violet-600 border border-violet-500/40 hover:border-violet-300 text-violet-200 hover:text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]
                                in-[.light]:bg-white/90 in-[.light]:hover:bg-violet-600 in-[.light]:border-violet-200 in-[.light]:text-violet-700 in-[.light]:hover:text-white in-[.light]:shadow-md"
                            aria-label="Previous slide"
                        >
                            <IoChevronForward size={20} />
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}
