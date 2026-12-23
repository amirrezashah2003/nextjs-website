import { prisma } from "@/lib/prisma";

export async function readCart(userId) {
  const cart = await prisma.cart.findUnique({
    where: { userId },
    include: {
      items: {
        orderBy: { id: "asc" },
        include: { product: { select: { id: true, name: true, img: true, price: true, brand: true } } },
      },
    },
  });
  if (!cart) return null;
  return {
    ...cart,
    items: cart.items.map(item => ({ ...item, price: item.product.price })),
  };
}

export async function addCartItem(db, cartId, productId, quantity) {
  const product = await db.product.findUnique({ where: { id: productId }, select: { price: true } });
  if (!product) return "missing";
  const written = await db.$executeRaw`
    INSERT INTO "CartItem" ("cartId", "productId", "quantity", "price", "updatedAt")
    VALUES (${cartId}, ${productId}, ${quantity}, ${product.price}, CURRENT_TIMESTAMP)
    ON CONFLICT ("cartId", "productId") DO UPDATE SET
      "quantity" = "CartItem"."quantity" + EXCLUDED."quantity",
      "price" = EXCLUDED."price",
      "updatedAt" = CURRENT_TIMESTAMP
    WHERE "CartItem"."quantity" + EXCLUDED."quantity" <= 99
  `;
  return written ? "added" : "limit";
}
