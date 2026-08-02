/**
 * FavoritesContext.jsx
 * -----------------------------------------
 * الاستخدام: إدارة قائمة المفضلة الخاصة بالمستخدم.
 * - إضافة/إزالة منتج من المفضلة تتطلب تسجيل دخول (بيرجع requiresLogin: true لو لأ).
 * - المنتج مايتكررش لو موجود بالفعل.
 * - محتاج AuthProvider يلف حواليه (بيستخدم useAuth جواه).
 *
 * الاستخدام: import { useFavorites } from "../context/FavoritesContext";
 */
import { createContext, useContext, useState } from "react";
import { useAuth } from "./AuthContext";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const { isLoggedIn } = useAuth();

  const toggleFavorite = (productId) => {
    if (!isLoggedIn) {
      // هنا هتوجهه لصفحة تسجيل الدخول من الـ component اللي بيستدعي الدالة
      return { requiresLogin: true };
    }
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
    return { requiresLogin: false };
  };

  const isFavorite = (productId) => favorites.includes(productId);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
