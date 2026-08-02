/**
 * AuthContext.jsx
 * -----------------------------------------
 * الاستخدام: إدارة بيانات تسجيل الدخول لكل المستخدمين (زائر / مستخدم / تاجر).
 * بيوفر: user الحالي، دوال login/logout، وحالات جاهزة زي isLoggedIn و canSell
 * (بيتحقق إن التاجر معتمد "approved" قبل ما يقدر يبيع، حسب سياسة صافي).
 *
 * لازم يلف حوالين أي Provider تاني محتاج يعرف حالة الدخول (زي FavoritesContext).
 * الاستخدام: import { useAuth } from "../context/AuthContext";
 */
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // شكل user المتوقع:
  // {
  //   id, name, email,
  //   role: "user" | "merchant",
  //   merchantStatus: "pending" | "approved" | "rejected" | "suspended" // للتاجر بس
  // }

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  const isLoggedIn = !!user;
  const isMerchant = user?.role === "merchant";
  const canSell = isMerchant && user?.merchantStatus === "approved";

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoggedIn, isMerchant, canSell }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
