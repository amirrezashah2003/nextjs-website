export default function ProductCarouselSkeleton(){
    return (
        <div className="p-3 my-20 bg-gray-800 in-[.light]:bg-gray-200 rounded-lg">
            <div className="h-8 w-48 bg-gray-400/20 animate-pulse rounded mb-6" /> {/* اسکلتون عنوان */}
            
            {/* ایجاد شبکه‌ای شبیه به اسلایدهای کروسل */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="h-80 flex flex-col justify-between rounded-lg p-4 bg-bg-secondary">
                        {/* اسکلتون عکس */}
                        <div className="w-full h-40 bg-gray-400/20 animate-pulse rounded-md" />
                        
                        <div className="space-y-3">
                            {/* اسکلتون نام محصول */}
                            <div className="h-5 w-3/4 bg-gray-400/20 animate-pulse rounded" />
                            {/* اسکلتون قیمت */}
                            <div className="h-4 w-1/2 bg-gray-400/20 animate-pulse rounded" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}