/**
 * axiosInstance.js
 * -----------------------------------------
 * الاستخدام: نقطة الدخول الوحيدة لكل نداءات الـ API في المشروع.
 * - بيضيف التوكن أوتوماتيك لكل request لو موجود.
 * - لو التوكن انتهى (401)، بيسجل خروج المستخدم ويوديه لصفحة تسجيل الدخول تلقائياً.
 *
 * كل ملفات api/*.js لازم تستورد الملف ده بدل ما تستخدم axios مباشرة.
 */
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// قبل كل request: يضيف التوكن لو موجود
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// بعد كل response: لو التوكن منتهي (401)، يسجل خروج تلقائي
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
