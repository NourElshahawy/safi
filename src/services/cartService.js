/**
 * cartService.js
 * -----------------------------------------
 * الاستخدام: حسابات السلة (الإجمالي، الشحن، السعر الكلي).
 * - لو مفيش عنوان مدخل، الشحن بيرجع null ("يتم احتسابها لاحقاً" في الواجهة).
 * - شحن مجاني لو الإجمالي 1000 أو أكتر (منطق مبدئي، عدّله حسب سياستك).
 */

export function calculateSubtotal(cartItems) {
  return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// بيرجع إما رقم أو null (يعني "هيتحسب لاحقاً")
export function calculateShipping(subtotal, hasAddress) {
  if (!hasAddress) return null;
  if (subtotal >= 1000) return 0;
  return 50;
}

export function calculateCartTotal(cartItems, hasAddress = false) {
  const subtotal = calculateSubtotal(cartItems);
  const shipping = calculateShipping(subtotal, hasAddress);

  return {
    subtotal,
    shipping, // ممكن تكون null
    total: shipping === null ? null : subtotal + shipping,
  };
}
