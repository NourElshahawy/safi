/**
 * ProductCard.jsx
 * -----------------------------------------
 * الاستخدام: كارت عرض منتج واحد، بيتكرر في 4 صفحات مختلفة
 * (الرئيسية، قائمة القسم، نتائج البحث، صفحة المتجر). أي تعديل هنا بيتطبق في الكل.
 */
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
import { formatPrice } from "../../utils/formatPrice";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} />
      </Link>

      <h3>{product.name}</h3>
      <p>{formatPrice(product.price)}</p>
      <span className={`status status-${product.condition}`}>{product.condition}</span>

      <div className="product-card-actions">
        <button onClick={() => addToCart(product)}>🛒</button>
        <button onClick={() => toggleFavorite(product.id)}>
          {isFavorite(product.id) ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
