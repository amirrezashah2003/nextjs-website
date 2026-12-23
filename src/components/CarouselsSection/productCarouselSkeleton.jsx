// اسکلتن کروسل محصولات با جای‌نگهدارهای درخشان
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';

export default function ProductCarouselSkeleton({ count = 4, className = "" }) {
    return (
        <div className={`glass-surface carousel-surface carousel-glow relative isolate my-16 rounded-2xl p-4 sm:p-6 backdrop-blur-3xl transition-colors duration-300 bg-[#080516]/20 border border-violet-500/30 shadow-[0_0_35px_-8px_rgba(139,92,246,0.35),inset_0_0_20px_-10px_rgba(139,92,246,0.2)] in-[.light]:bg-white/5 in-[.light]:border-violet-200 in-[.light]:shadow-[0_10px_30px_-5px_rgba(139,92,246,0.1),0_0_15px_rgba(139,92,246,0.05)] ${className}`}>
            {/* لایه نور افکتی محو پس‌زمینه */}
            <div
                className="absolute -inset-1 -z-10 rounded-2xl blur-xl pointer-events-none transition-opacity duration-300 bg-gradient-to-r from-violet-600/20 via-fuchsia-600/10 to-violet-600/20 opacity-70 in-[.light]:from-violet-400/15 in-[.light]:via-purple-300/10 in-[.light]:to-violet-400/15 in-[.light]:opacity-80"
                aria-hidden="true"
            />

            {/* عنوان + نشانگر نئونی */}
            <div className="flex items-center gap-3 mb-6">
                <span className="w-1.5 h-6 rounded-full bg-violet-600 in-[.light]:bg-violet-500 shadow-[0_0_12px_#a855f7] in-[.light]:shadow-[0_0_8px_rgba(139,92,246,0.4)]" />
                <span className="animate-pulse block h-6 w-40 sm:w-52 rounded-md bg-white/10 in-[.light]:bg-violet-500/15" />
            </div>

            <div className="relative group">
                <div className="flex gap-[18px] overflow-hidden !py-3">
                    {Array.from({ length: count }, (_, index) => (
                        <div
                            key={index}
                            className="h-84 w-[55%] sm:w-[45%] md:w-[calc((100%-36px)/3)] lg:w-[calc((100%-54px)/4)] shrink-0 flex flex-col justify-between rounded-xl p-4 backdrop-blur-md bg-[#0d0922]/45 border border-violet-500/25 shadow-[0_0_15px_-4px_rgba(139,92,246,0.2),inset_0_0_12px_-5px_rgba(139,92,246,0.15)] in-[.light]:bg-white/35 in-[.light]:border-violet-100 in-[.light]:shadow-[0_4px_12px_rgba(0,0,0,0.03)]"
                        >
                            {/* باکس تصویر */}
                            <div className="relative w-full h-40 md:h-48 overflow-hidden rounded-lg flex items-center justify-center p-2 bg-[#070414]/20 in-[.light]:bg-violet-100/20">
                                
                            </div>

                            {/* نام و قیمت */}
                            <div className="mt-3 flex flex-col gap-2">
                                <div className="flex flex-col gap-2">
                                    <span className="animate-pulse block h-3.5 w-full rounded-md bg-white/10 in-[.light]:bg-violet-500/15" />
                                    <span className="animate-pulse block h-3.5 w-2/3 rounded-md bg-white/10 in-[.light]:bg-violet-500/15" />
                                </div>
                                <span className="animate-pulse block h-4 w-20 self-end rounded-md bg-white/10 in-[.light]:bg-violet-500/15" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* دکمه‌های ناوبری (تزئینی، غیرفعال) */}
                <button
                    type="button"
                    className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full backdrop-blur-md bg-[#0d0824]/80 border border-violet-500/40 text-violet-200 shadow-[0_0_15px_rgba(139,92,246,0.3)] in-[.light]:bg-white/90 in-[.light]:border-violet-200 in-[.light]:text-violet-700 in-[.light]:shadow-md opacity-60 pointer-events-none"
                    aria-hidden="true"
                    tabIndex={-1}
                >
                    <IoChevronBack size={20} />
                </button>

                <button
                    type="button"
                    className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full backdrop-blur-md bg-[#0d0824]/80 border border-violet-500/40 text-violet-200 shadow-[0_0_15px_rgba(139,92,246,0.3)] in-[.light]:bg-white/90 in-[.light]:border-violet-200 in-[.light]:text-violet-700 in-[.light]:shadow-md opacity-60 pointer-events-none"
                    aria-hidden="true"
                    tabIndex={-1}
                >
                    <IoChevronForward size={20} />
                </button>
            </div>
        </div>
    );
}
