import { prisma } from "@/lib/prisma";
import ProductCarousel from "./ProductCarousel";


async function getProducts() {
    const categories = ["laptop", "mobile", "tablet", "console"];
    const [laptops, mobiles, tablets, consoles] = await Promise.all(
        categories.map(category => prisma.product.findMany({
            where: { category },
            orderBy: { id: "asc" },
            take: 12,
            select: { id: true, name: true, img: true, price: true },
        }))
    );
    return { laptops, mobiles, tablets, consoles };
}

export default async function CarouselsSection(){
    let products;
    try {
        products = await getProducts();
    } catch (error) {
        console.error("Unable to load homepage product carousels:", error);
        return null;
    }

    const { laptops, mobiles, tablets, consoles } = products;
    return (
    <div className="space-y-8">
        <ProductCarousel title="لپ‌تاپ‌های پیشنهادی" initialData={laptops} />
        <ProductCarousel title="موبایل‌های پرفروش" initialData={mobiles} />
        <ProductCarousel title="تبلت های پرفروش" initialData={tablets} />
        <ProductCarousel title="کنسول های پرفروش" initialData={consoles} />
    </div>
    );
}




