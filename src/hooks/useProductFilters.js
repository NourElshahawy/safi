/**
 * useProductFilters.js
 * -----------------------------------------
 * الاستخدام: hook بيدير حالة الفلاتر والترتيب لأي صفحة بتعرض منتجات
 * (CategoryProducts, StorePage, SearchResults) عشان مايتكررش نفس الكود في كل صفحة.
 * بيستخدم productService.js في التنفيذ الفعلي للفلترة والترتيب.
 *
 * الاستخدام: const { filters, updateFilter, resetFilters, sortBy, setSortBy, result } = useProductFilters(products);
 */
import { useState, useMemo } from "react";
import { applyAllFilters, sortProducts } from "../services/productService";

export function useProductFilters(products) {
  const [filters, setFilters] = useState({
    category: null,
    priceFrom: null,
    priceTo: null,
    conditions: [],
    merchantRanks: [],
  });
  const [sortBy, setSortBy] = useState("newest");

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      category: null,
      priceFrom: null,
      priceTo: null,
      conditions: [],
      merchantRanks: [],
    });
  };

  // useMemo عشان الفلترة متتعملش تاني في كل render، بس لما البيانات أو الفلاتر تتغير
  const result = useMemo(() => {
    const filtered = applyAllFilters(products, filters);
    return sortProducts(filtered, sortBy);
  }, [products, filters, sortBy]);

  return { filters, updateFilter, resetFilters, sortBy, setSortBy, result };
}
