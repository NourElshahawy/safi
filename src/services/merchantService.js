/**
 * merchantService.js
 * -----------------------------------------
 * الاستخدام: منطق حالة التاجر ودلالاتها (الألوان والصلاحيات المرتبطة بكل حالة).
 * الحالات حسب PDF صافي: قيد المراجعة (أصفر)، موثوق (أخضر)، مرفوض (أحمر)، موقوف (أسود).
 */

export const MERCHANT_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
  SUSPENDED: "suspended",
};

const STATUS_META = {
  pending: { label: "قيد المراجعة", color: "amber" },
  approved: { label: "موثوق", color: "green" },
  rejected: { label: "مرفوض", color: "red" },
  suspended: { label: "موقوف", color: "black" },
};

export function getMerchantStatusMeta(status) {
  return STATUS_META[status] || STATUS_META.pending;
}

// هل التاجر يقدر يضيف منتجات ويبيع؟
export function canMerchantSell(merchant) {
  return merchant.status === MERCHANT_STATUS.APPROVED;
}

// هل التاجر يقدر يسجل دخول؟
export function canMerchantLogin(merchant) {
  return merchant.status !== MERCHANT_STATUS.SUSPENDED;
}
