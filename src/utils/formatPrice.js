/**
 * formatPrice.js
 * -----------------------------------------
 * الاستخدام: تنسيق أي رقم سعر ليظهر بشكل موحد في كل المشروع (عملة + فواصل).
 * الاستخدام: formatPrice(1500) → "1,500.00 EGP" (غيّر الكود والعملة حسب السوق المستهدف)
 */
export function formatPrice(price) {
  return new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: "EGP",
  }).format(price);
}
