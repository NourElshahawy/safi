/**
 * AddProduct.jsx
 * -----------------------------------------
 * الاستخدام: صفحة إضافة منتج للتاجر. أعقد صفحة في المشروع لأن الحقول
 * بتتغير حسب القسم المختار (هاتف/لابتوب/تابلت/مكتبي) - بدل 4 صفحات منفصلة،
 * صفحة واحدة والحقول المتخصصة بس هي اللي بتتغير كـ component منفصل.
 * بيستخدم useProductForm.js لإدارة الفورم.
 */
import { useState } from "react";
import { useProductForm } from "../../hooks/useProductForm";
import PhoneFields from "../../components/ui/product-forms/PhoneFields";
// import LaptopFields from "../../components/ui/product-forms/LaptopFields";
// import TabletFields from "../../components/ui/product-forms/TabletFields";
// import DesktopFields from "../../components/ui/product-forms/DesktopFields";

const CATEGORY_FIELDS = {
  phones: PhoneFields,
  // laptops: LaptopFields,
  // tablets: TabletFields,
  // desktops: DesktopFields,
};

function AddProduct() {
  const [category, setCategory] = useState("");
  const { values, errors, updateField, validate } = useProductForm({
    name: "",
    price: "",
    quantity: "",
  });

  const SpecFieldsComponent = CATEGORY_FIELDS[category];

  const handleSave = () => {
    if (!validate()) return;
    // إرسال البيانات عن طريق api/productsApi.js -> addProduct(category, values)
  };

  return (
    <div>
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="">اختر القسم الرئيسي</option>
        <option value="phones">الهواتف</option>
        <option value="laptops">اللابتوبات</option>
        <option value="tablets">الأجهزة اللوحية</option>
        <option value="desktops">الحواسيب المكتبية</option>
      </select>

      <input
        placeholder="اسم المنتج"
        value={values.name}
        onChange={(e) => updateField("name", e.target.value)}
      />
      {errors.name && <p className="error">{errors.name}</p>}

      <input
        placeholder="السعر"
        value={values.price}
        onChange={(e) => updateField("price", e.target.value)}
      />
      {errors.price && <p className="error">{errors.price}</p>}

      {SpecFieldsComponent && (
        <SpecFieldsComponent values={values} onChange={updateField} />
      )}

      <button onClick={handleSave}>حفظ ونشر</button>
    </div>
  );
}

export default AddProduct;
