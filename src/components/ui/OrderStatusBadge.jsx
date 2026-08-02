/**
 * OrderStatusBadge.jsx
 * -----------------------------------------
 * الاستخدام: عرض حالة الطلب بشكل ولون موحد في كل مكان (سجل الطلبات، تفاصيل الطلب).
 * لو حبيت تغير نص أو لون حالة معينة، بتغيرها هنا بس مش في كل صفحة.
 */
const STATUS_STYLES = {
  pending_payment: { label: "بانتظار الدفع", color: "gray" },
  shipped: { label: "تم الشحن", color: "blue" },
  delivered: { label: "تم التسليم", color: "green" },
  cancelled: { label: "ملغي", color: "red" },
  returned: { label: "مسترجع", color: "orange" },
};

function OrderStatusBadge({ status }) {
  const { label, color } = STATUS_STYLES[status] || {};
  return <span className={`badge badge-${color}`}>{label}</span>;
}

export default OrderStatusBadge;
