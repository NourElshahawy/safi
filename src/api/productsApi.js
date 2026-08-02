/**
 * productsApi.js
 * -----------------------------------------
 * الاستخدام: كل نداءات السيرفر الخاصة بالمنتجات.
 * يشمل: تفاصيل منتج، منتجات حسب قسم، بحث، أحدث المنتجات، الأكثر مبيعاً،
 * وكمان دوال خاصة بالتاجر (إضافة منتج، عرض منتجاته).
 */
import axiosInstance from "./axiosInstance";

export async function getProductById(id) {
  const { data } = await axiosInstance.get(`/products/${id}`);
  return data;
}

export async function getProductsByCategory(categoryId, filters = {}) {
  const { data } = await axiosInstance.get(`/products`, {
    params: { category: categoryId, ...filters },
  });
  return data;
}

export async function searchProducts(query) {
  const { data } = await axiosInstance.get(`/products/search`, {
    params: { q: query },
  });
  return data;
}

export async function getLatestProducts() {
  const { data } = await axiosInstance.get(`/products/latest`);
  return data;
}

export async function getBestSellers() {
  const { data } = await axiosInstance.get(`/products/best-sellers`);
  return data;
}

// خاصة بالتاجر
export async function addProduct(categoryId, productData) {
  const { data } = await axiosInstance.post(`/merchant/products`, {
    category: categoryId,
    ...productData,
  });
  return data;
}

export async function getMerchantProducts() {
  const { data } = await axiosInstance.get(`/merchant/products`);
  return data;
}
