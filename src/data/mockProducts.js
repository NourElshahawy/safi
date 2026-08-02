/**
 * mockProducts.js
 * -----------------------------------------
 * الاستخدام: بيانات منتجات وهمية للعمل عليها قبل ما الباك اند يخلص.
 * الشكل هنا لازم يطابق شكل البيانات اللي هيرجعها الـ API الحقيقي لاحقاً
 * (بما فيها specs المختلفة حسب القسم: هاتف، لابتوب، تابلت...).
 */

export const mockProducts = [
  {
    id: 1,
    name: "iPhone 13 Pro",
    categoryId: "phones",
    price: 15000,
    stock: 3,
    condition: "used_excellent",
    image: "/assets/iphone13.jpg",
    merchantId: 101,
    merchantRank: "trusted",
    createdAt: "2026-07-01",
    rating: 4.5,
    specs: {
      model: "iPhone 13 Pro",
      color: "أزرق",
      storage: "256GB",
      batteryHealth: 89,
      screenType: "Super Retina XDR",
    },
  },
  {
    id: 2,
    name: "MacBook Pro 14",
    categoryId: "laptops",
    price: 45000,
    stock: 1,
    condition: "used_good",
    image: "/assets/macbook14.jpg",
    merchantId: 102,
    merchantRank: "verified",
    createdAt: "2026-06-20",
    rating: 4.8,
    specs: {
      processor: "Apple M2 Pro",
      ram: "16GB",
      storage: "512GB SSD",
      screenSize: "14.2 بوصة",
    },
  },
];
