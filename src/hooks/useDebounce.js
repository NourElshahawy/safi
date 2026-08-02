/**
 * useDebounce.js
 * -----------------------------------------
 * الاستخدام: تأخير تحديث قيمة معينة (زي نص البحث) لحد ما المستخدم يوقف عن الكتابة
 * لفترة معينة، عشان مايتبعتش API request مع كل حرف بيكتبه.
 *
 * الاستخدام: const debouncedQuery = useDebounce(query, 400);
 */
import { useState, useEffect } from "react";

export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
