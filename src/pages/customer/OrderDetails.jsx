/**
 * OrderDetails.jsx
 * -----------------------------------------
 * الاستخدام: صفحة تفاصيل طلب واحد. مثال كامل بيوضح إزاي كل الطبقات بتشتغل مع بعض:
 * hooks (useFetch) → api (getOrderById/cancelOrder) → services (canCancelOrder).
 */
import { useParams } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
import { getOrderById, cancelOrder } from "../../api/ordersApi";
import { canCancelOrder, canReturnOrder, canReviewOrder } from "../../services/orderService";
import OrderStatusBadge from "../../components/ui/OrderStatusBadge";

function OrderDetails() {
  const { id } = useParams();
  const { data: order, loading } = useFetch(() => getOrderById(id), [id]);

  const handleCancel = async () => {
    await cancelOrder(id);
    window.location.reload(); // أو تحديث الـ state بدل إعادة تحميل الصفحة
  };

  if (loading) return <p>جاري التحميل...</p>;
  if (!order) return null;

  return (
    <div>
      <h2>طلب رقم {order.id}</h2>
      <OrderStatusBadge status={order.status} />

      {canCancelOrder(order) && <button onClick={handleCancel}>إلغاء الطلب</button>}
      {canReturnOrder(order) && <button>طلب استرجاع</button>}
      {canReviewOrder(order) && <button>تقييم المنتج</button>}
    </div>
  );
}

export default OrderDetails;
