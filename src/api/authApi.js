/**
 * authApi.js
 * -----------------------------------------
 * الاستخدام: كل نداءات السيرفر الخاصة بالتسجيل وتسجيل الدخول والتحقق من OTP.
 * يشمل: تسجيل مستخدم فرد، تسجيل تاجر (فرد/شركة/عمل حر)، التحقق من الكود.
 */
import axiosInstance from "./axiosInstance";

export async function loginRequest(credentials) {
  const { data } = await axiosInstance.post("/auth/login", credentials);
  return data; // { user, token } أو { requiresOtp: true }
}

export async function registerIndividual(formData) {
  const { data } = await axiosInstance.post("/auth/register/individual", formData);
  return data;
}

export async function registerMerchant(merchantType, formData) {
  // merchantType: "individual" | "company" | "freelancer"
  const { data } = await axiosInstance.post(
    `/auth/register/merchant/${merchantType}`,
    formData
  );
  return data;
}

export async function verifyOtp(code) {
  const { data } = await axiosInstance.post("/auth/verify-otp", { code });
  return data;
}

export async function resendOtp() {
  const { data } = await axiosInstance.post("/auth/resend-otp");
  return data;
}
