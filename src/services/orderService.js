/**
 * orderService.js
 * -----------------------------------------
 * الاستخدام: كل منطق العمل الخاص بحالات الطلب (business logic بدون state أو UI).
 * - canCancelOrder: هل يظهر زر "إلغاء الطلب"؟ (لازم يكون قبل حالة "تم الشحن")
 * - canReturnOrder: هل يظهر زر "طلب استرجاع"؟ (لازم "تم التسليم" ومش متعدي فترة السماح)
 * - canReviewOrder: هل يقدر يقيّم المنتج؟ (لازم الطلب مكتمل/مُستلم)
 *
 * الملف ده بيمركز كل الشروط المعقدة في مكان واحد بدل تكرارها في كل صفحة.
 */

export const ORDER_STATUS = {
  PENDING_PAYMENT: "pending_payment",
  PAID: "paid",
  PREPARING: "preparing",
  AWAITING_SHIPPING: "awaiting_shipping",
  SHIPPED: "shipped",
  IN_DELIVERY: "in_delivery",
  DELIVERED: "delivered",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
  RETURNED: "returned",
};

// ترتيب الحالات زمنياً — مهم عشان نعرف "قبل الشحن" يعني إيه بالظبط
const STATUS_ORDER = [
  ORDER_STATUS.PENDING_PAYMENT,
  ORDER_STATUS.PAID,
  ORDER_STATUS.PREPARING,
  ORDER_STATUS.AWAITING_SHIPPING,
  ORDER_STATUS.SHIPPED,
  ORDER_STATUS.IN_DELIVERY,
  ORDER_STATUS.DELIVERED,
];

const RETURN_WINDOW_DAYS = 14; // فترة السماح بالاسترجاع

export function canCancelOrder(order) {
  if (order.status === ORDER_STATUS.CANCELLED) return false;
  const currentIndex = STATUS_ORDER.indexOf(order.status);
  const shippedIndex = STATUS_ORDER.indexOf(ORDER_STATUS.SHIPPED);
  return currentIndex < shippedIndex;
}

export function canReturnOrder(order) {
  if (order.status !== ORDER_STATUS.DELIVERED) return false;
  if (order.hasReturnRequest) return false;

  const deliveredDate = new Date(order.deliveredAt);
  const daysSinceDelivery = (Date.now() - deliveredDate) / (1000 * 60 * 60 * 24);
  return daysSinceDelivery <= RETURN_WINDOW_DAYS;
}

export function canReviewOrder(order) {
  return (
    order.status === ORDER_STATUS.COMPLETED || order.status === ORDER_STATUS.DELIVERED
  );
}
