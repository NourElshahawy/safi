/**
 * constants.js
 * -----------------------------------------
 * الاستخدام: أي قيمة ثابتة بتتكرر في المشروع (أدوار، حالات، روابط) تتحط هنا
 * بدل ما تتكرر كـ string يدوي في كل ملف. لو القيمة اتغيرت، بتتغير هنا بس.
 */

export const ROLES = {
  USER: "user",
  MERCHANT: "merchant",
};

export const MERCHANT_TYPES = {
  INDIVIDUAL: "individual",
  COMPANY: "company",
  FREELANCER: "freelancer",
};

export const API_BASE_URL = "https://api.safi.com/v1";
