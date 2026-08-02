/**
 * ordersApi.js
 * -----------------------------------------
 * الاستخدام: كل نداءات السيرفر الخاصة بالطلبات.
 * يشمل: إنشاء طلب، عرض طلباتي، تفاصيل طلب، إلغاء طلب، طلب استرجاع.
 */
import axiosInstance from "./axiosInstance";

export async function createOrder(orderData) {
  const { data } = await axiosInstance.post(`/orders`, orderData);
  return data; // فيها رقم الطلب الفريد
}

export async function getMyOrders(filters = {}) {
  const { data } = await axiosInstance.get(`/orders`, { params: filters });
  return data;
}

export async function getOrderById(id) {
  const { data } = await axiosInstance.get(`/orders/${id}`);
  return data;
}

export async function cancelOrder(id) {
  const { data } = await axiosInstance.post(`/orders/${id}/cancel`);
  return data;
}

export async function requestReturn(id, returnData) {
  // returnData: { productIds, description, images }
  const { data } = await axiosInstance.post(`/orders/${id}/return`, returnData);
  return data;
}
