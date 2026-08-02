/**
 * CartContext.jsx
 * -----------------------------------------
 * الاستخدام: إدارة سلة التسوق (إضافة/حذف/تعديل كمية) عن طريق Context بديل عن Redux.
 * - لو المنتج موجود بالفعل في السلة، بتزيد الكمية بدل ما تضيف سجل جديد.
 * - الكمية متتجاوزش المخزون المتاح (stock).
 * - لو الكمية وصلت 0، المنتج بيتشال من السلة تلقائياً.
 *
 * الاستخدام: import { useCart } from "../context/CartContext";
 * بيوفر: cartItems, addToCart, removeFromCart, updateQuantity, cartCount
 */
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  // شكل العنصر: { productId, name, price, image, quantity, stock, merchantId }

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.productId === product.id);

      if (existing) {
        const newQty = Math.min(existing.quantity + 1, product.stock);
        return prev.map((item) =>
          item.productId === product.id ? { ...item, quantity: newQty } : item
        );
      }

      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
          stock: product.stock,
          merchantId: product.merchantId,
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const updateQuantity = (productId, newQty) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.productId !== productId) return item;
          const clampedQty = Math.max(0, Math.min(newQty, item.stock));
          return { ...item, quantity: clampedQty };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity, cartCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
