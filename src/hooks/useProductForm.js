/**
 * useProductForm.js
 * -----------------------------------------
 * الاستخدام: إدارة بيانات وأخطاء فورم إضافة/تعديل منتج، بيشتغل مع أي قسم
 * (هاتف/لابتوب/تابلت/مكتبي) لأنه بياخد initialValues ديناميكي.
 * بيستخدم utils/validateForm.js في التحقق من صحة البيانات.
 *
 * الاستخدام: const { values, errors, updateField, validate, reset } = useProductForm({...});
 */
import { useState } from "react";
import { validateProductForm } from "../utils/validateForm";

export function useProductForm(initialValues = {}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const updateField = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const newErrors = validateProductForm(values);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const reset = () => {
    setValues(initialValues);
    setErrors({});
  };

  return { values, errors, updateField, validate, reset };
}
