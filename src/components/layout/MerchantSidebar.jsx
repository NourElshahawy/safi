/**
 * MerchantSidebar.jsx
 * -----------------------------------------
 * الاستخدام: القائمة الجانبية الثابتة في كل صفحات لوحة تحكم التاجر
 * (الداشبورد، المنتجات، الطلبات، الاسترجاع، الفواتير، الملف الشخصي).
 */
import { NavLink } from "react-router-dom";

const LINKS = [
  { to: "/merchant/dashboard", label: "الداشبورد" },
  { to: "/merchant/products", label: "المنتجات" },
  { to: "/merchant/orders", label: "الطلبات" },
  { to: "/merchant/returns", label: "الاسترجاع" },
  { to: "/merchant/invoices", label: "الفواتير" },
  { to: "/merchant/profile", label: "الملف الشخصي" },
];

function MerchantSidebar() {
  return (
    <aside className="merchant-sidebar">
      {LINKS.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          {link.label}
        </NavLink>
      ))}
    </aside>
  );
}

export default MerchantSidebar;
