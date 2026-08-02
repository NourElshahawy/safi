/**
 * validateForm.js
 * -----------------------------------------
 * الاستخدام: دوال التحقق من صحة بيانات المستخدم قبل إرسالها للسيرفر.
 * يشمل: تحقق من الإيميل، الباسورد، وفورم إضافة منتج.
 */

export function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

export function validatePassword(password) {
  return password.length >= 6;
}

export function validateProductForm({ name, price, stock }) {
  const errors = {};
  if (!name || name.trim() === "") errors.name = "اسم المنتج مطلوب";
  if (!price || price <= 0) errors.price = "السعر لازم يكون أكبر من صفر";
  if (stock < 0) errors.stock = "الكمية مينفعش تكون سالبة";
  return errors; // object فاضي = مفيش أخطاء
}
