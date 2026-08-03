/**
 * Dashboard.jsx
 * -----------------------------------------
 * الاستخدام: صفحة placeholder للوحة تحكم التاجر، بيوصلها بعد نجاح الـ OTP.
 * هنطورها لاحقاً بالكروت والإحصائيات (Recharts) والجداول.
 */
import MerchantSidebar from "../../components/layout/MerchantSidebar";

function Dashboard() {
  return (
    <div style={{ display: "flex" }}>
      <MerchantSidebar />
      <div>
        <h1>لوحة تحكم التاجر</h1>
        <p>هنضيف هنا الإحصائيات والمنتجات والطلبات قريباً</p>
      </div>
    </div>
  );
}

export default Dashboard;