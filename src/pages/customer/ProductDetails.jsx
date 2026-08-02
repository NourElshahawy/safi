/**
 * ProductDetails.jsx
 * -----------------------------------------
 * الاستخدام: صفحة تفاصيل منتج واحد. بتستخدم useFetch لجلب البيانات،
 * و useCart/useFavorites للتفاعل معاها. اسم المتجر قابل للضغط ويودي لـ StorePage.
 */
import { useParams, Link } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
import { getProductById } from "../../api/productsApi";
import { useCart } from "../../context/CartContext";
import { useFavorites } from "../../context/FavoritesContext";
// import ImageGallery from "../../components/ui/ImageGallery";
// import ReviewsList from "../../components/ui/ReviewsList";

function ProductDetails() {
  const { id } = useParams();
  const { data: product, loading, error } = useFetch(() => getProductById(id), [id]);
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  if (loading) return <p>جاري التحميل...</p>;
  if (error) return <p>حدث خطأ في تحميل المنتج</p>;
  if (!product) return null;

  return (
    <div>
      {/* <ImageGallery images={product.images} /> */}
      <h1>{product.name}</h1>
      <p>
        {product.category} — {product.condition}
      </p>
      <p>{product.price} ج.م</p>

      <button onClick={() => addToCart(product)}>إضافة إلى السلة</button>
      <button onClick={() => toggleFavorite(product.id)}>
        {isFavorite(product.id) ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}
      </button>

      <Link to={`/store/${product.merchantId}`}>{product.storeName}</Link>

      {/* <ReviewsList productId={product.id} /> */}
    </div>
  );
}

export default ProductDetails;
