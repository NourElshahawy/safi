/**
 * Navbar.jsx
 * -----------------------------------------
 * الاستخدام: الشريط العلوي الظاهر في كل صفحات العميل.
 * بيربط 3 contexts مع بعض: Auth (حالة الدخول)، Cart (عدد السلة)، Favorites (عدد المفضلة).
 * الكومبوننت نفسه مفيهوش أي منطق حسابي - كله جاي من الـ context، هو بس بيعرض.
 */
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";

function Navbar() {
  const { user, isLoggedIn } = useAuth();
  const { cartCount } = useCart();
  const { favorites } = useFavorites();

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        صافي
      </Link>

      {/* شريط البحث - ممكن تستبدله بـ components/ui/SearchBar.jsx لاحقاً */}
      <input type="text" placeholder="ابحث عن منتج..." className="navbar-search" />

      <div className="navbar-actions">
        <button>العربية</button>

        <Link to="/favorites" className="icon-badge">
          ❤️ <span>{favorites.length}</span>
        </Link>

        <Link to="/cart" className="icon-badge">
          🛒 <span>{cartCount}</span>
        </Link>

        {isLoggedIn ? (
          <Link to="/profile">{user.name}</Link>
        ) : (
          <Link to="/login">تسجيل الدخول</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
