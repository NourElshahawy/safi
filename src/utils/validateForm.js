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


export function validatePhone(phone) {
  const regex = /^[0-9]{9,15}$/; // أرقام بس، من 9 لـ 15 رقم
  return regex.test(phone);
}

export function validateRequired(value) {
  return value !== null && value !== undefined && String(value).trim() !== "";
}

export function validateIban(iban) {
  // تحقق مبدئي: يبدأ بحرفين (كود الدولة) متبوعين بأرقام/حروف
  const regex = /^[A-Za-z]{2}[0-9A-Za-z]{10,30}$/;
  return regex.test(iban);
}

export function validateMerchantStep1(formData, isCompany) {
  const errors = {};
  if (!validateRequired(formData.storeName)) errors.storeName = "اسم المنشأة مطلوب";
  if (isCompany && !validateRequired(formData.address)) errors.address = "عنوان المحل مطلوب";
  if (!validatePhone(formData.phone)) errors.phone = "رقم الجوال غير صحيح";
  if (!validateEmail(formData.email)) errors.email = "البريد الإلكتروني غير صحيح";
  if (!validateRequired(formData.commercialRegisterNumber))
    errors.commercialRegisterNumber = "رقم السجل التجاري مطلوب";
  if (!formData.authorizedPersonId) errors.authorizedPersonId = "لازم ترفع هوية المفوض";

  if (isCompany) {
    if (!formData.taxCertificate) errors.taxCertificate = "لازم ترفع شهادة الضريبة";
  } else {
    if (!formData.freelanceDocument) errors.freelanceDocument = "لازم ترفع وثيقة العمل الحر";
  }

  return errors;
}

export function validateMerchantStep2(formData) {
  const errors = {};
  if (!validateIban(formData.iban)) errors.iban = "رقم الآيبان غير صحيح";
  if (!validateRequired(formData.bankName)) errors.bankName = "اسم البنك مطلوب";
  if (!validateRequired(formData.cardHolderName)) errors.cardHolderName = "اسم صاحب الحساب مطلوب";
  if (!formData.agreedToTerms) errors.agreedToTerms = "لازم توافق على الشروط والأحكام";
  return errors;
}