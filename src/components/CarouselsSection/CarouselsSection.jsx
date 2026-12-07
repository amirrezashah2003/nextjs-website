import { prisma } from "@/lib/prisma";
import ProductCarousel from "./ProductCarousel";


async function getProducts(){
    const [laptops , mobiles , tablets , consoles] = await Promise.all([
        prisma.product.findMany({ where : {category: "laptop"} }),
        prisma.product.findMany({ where : {category: "mobile"} }),
        prisma.product.findMany({ where : {category: "tablet"} }),
        prisma.product.findMany({ where : {category: "console"} })
    ])
    return { laptops, mobiles, tablets, consoles };
}

export default async function CarouselsSection(){
    const { laptops , mobiles , tablets , consoles} = await getProducts()
    return (
    <div className="space-y-8">
        <ProductCarousel title="لپ‌تاپ‌های پیشنهادی" initialData={laptops} />
        <ProductCarousel title="موبایل‌های پرفروش" initialData={mobiles} />
        <ProductCarousel title="تبلت های پرفروش" initialData={tablets} />
        <ProductCarousel title="کنسول های پرفروش" initialData={consoles} />
    </div>
    );
}




