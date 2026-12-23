export function getGuestCart() {
  if (typeof window === "undefined") return [];
  try {
    const items = JSON.parse(localStorage.getItem("guest_cart") || "[]");
    if (!Array.isArray(items)) return [];
    return items.filter(item => Number.isInteger(item?.productId) && item.productId > 0 &&
      Number.isInteger(item.quantity) && item.quantity > 0);
  } catch {
    return [];
  }
}

export function saveGuestCart(items) {
  if (items.length) localStorage.setItem("guest_cart", JSON.stringify(items));
  else localStorage.removeItem("guest_cart");
  window.dispatchEvent(new Event("guest_cart_updated"));
}

export function addToGuestCart(product, quantity = 1) {
  const items = getGuestCart();
  const current = items.find(item => item.productId === product.id);
  if ((current?.quantity ?? 0) + quantity > 99 || (!current && items.length >= 100)) return false;
  if (current) current.quantity += quantity;
  else items.push({ productId: product.id, name: product.name, img: product.img, price: String(product.price), quantity });
  saveGuestCart(items);
  return true;
}
