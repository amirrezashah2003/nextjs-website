export default function ProductCardSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {[1,2,3,4,5,6,7,8].map(product => (
            <div className="flex flex-col bg-white in-[.dark]:bg-zinc-900  p-4 rounded-2xl shadow-sm animate-pulse">
                {/* بخش تصویر - با همان نسبت aspect-square */}
                <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-xl bg-gray-200 in-[.dark]:bg-zinc-800" />

                {/* بخش متن‌ها */}
                <div className="flex flex-col grow">
                    {/* نام محصول - دو خط اسکلتون */}
                    <div className="h-4 bg-gray-200 in-[.dark]:bg-zinc-800 rounded w-3/4 mb-4" />
                    <div className="h-4 bg-gray-200 in-[.dark]:bg-zinc-800 rounded w-1/2 mb-4" />
                    
                    {/* مشخصات فنی (info) - با ارتفاع ثابت برای جلوگیری از پرش صفحه */}
                    <div className="h-10 bg-gray-100 in-[.dark]:bg-zinc-800/50 rounded w-full mb-2" />
                </div>

                {/* بخش قیمت و دکمه */}
                <div className="mt-auto pt-4 border-t border-gray-100 in-[.dark]:border-gray-800 flex items-center justify-between">
                    {/* قیمت */}
                    <div className="h-4 bg-gray-200 in-[.dark]:bg-zinc-800 rounded w-20" />
                    
                    {/* دکمه */}
                    <div className="h-8 bg-gray-200 in-[.dark]:bg-zinc-800 rounded-lg w-16" />
                </div>
            </div>              
        ))}
    </div>
  );
}
