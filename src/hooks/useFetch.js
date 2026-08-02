/**
 * useFetch.js
 * -----------------------------------------
 * الاستخدام: wrapper عام لأي نداء API، بيدير حالات loading/error/data تلقائياً
 * بدل ما تكررهم يدوي في كل صفحة بتجيب بيانات من السيرفر.
 *
 * الاستخدام: const { data, loading, error } = useFetch(() => getProductById(id), [id]);
 */
import { useState, useEffect } from "react";

export function useFetch(fetchFn, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetchFn()
      .then((result) => {
        if (isMounted) setData(result);
      })
      .catch((err) => {
        if (isMounted) setError(err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false; // منع تحديث state بعد ما الـ component يتشال
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return { data, loading, error };
}
