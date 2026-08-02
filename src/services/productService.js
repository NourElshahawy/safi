/**
 * productService.js
 * -----------------------------------------
 * الاستخدام: كل منطق فلترة/ترتيب المنتجات (بدون state - دوال خالصة).
 * بيستخدم غالباً جوه hooks/useProductFilters.js اللي بيربطه بالـ UI.
 */

export function filterByCategory(products, categoryId) {
  if (!categoryId || categoryId === "all") return products;
  return products.filter((p) => p.categoryId === categoryId);
}

export function filterByPriceRange(products, min, max) {
  return products.filter((p) => {
    if (min && p.price < min) return false;
    if (max && p.price > max) return false;
    return true;
  });
}

export function filterByCondition(products, conditions) {
  if (!conditions?.length) return products;
  return products.filter((p) => conditions.includes(p.condition));
}

// فلترة حسب رتبة التاجر (من صفحة المتجر)
export function filterByMerchantRank(products, ranks) {
  if (!ranks?.length) return products;
  return products.filter((p) => ranks.includes(p.merchantRank));
}

// تطبيق كل الفلاتر مع بعض دفعة واحدة
export function applyAllFilters(products, filters) {
  let result = products;
  result = filterByCategory(result, filters.category);
  result = filterByPriceRange(result, filters.priceFrom, filters.priceTo);
  result = filterByCondition(result, filters.conditions);
  result = filterByMerchantRank(result, filters.merchantRanks);
  return result;
}

export function sortProducts(products, sortBy) {
  const sorted = [...products];
  switch (sortBy) {
    case "newest":
      return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    case "price_asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price_desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
}
