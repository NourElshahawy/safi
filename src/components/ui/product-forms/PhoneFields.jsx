/**
 * PhoneFields.jsx
 * -----------------------------------------
 * الاستخدام: الحقول المتخصصة بقسم "الهواتف" في فورم إضافة منتج (AddProduct.jsx).
 * نفس الفكرة بالظبط تتكرر لـ LaptopFields.jsx و TabletFields.jsx و DesktopFields.jsx
 * لكن بحقول مختلفة تناسب كل قسم.
 */
function PhoneFields({ values, onChange }) {
  return (
    <>
      <input placeholder="الموديل" onChange={(e) => onChange("model", e.target.value)} />
      <input placeholder="اللون" onChange={(e) => onChange("color", e.target.value)} />
      <select onChange={(e) => onChange("storage", e.target.value)}>
        <option>64GB</option>
        <option>128GB</option>
        <option>256GB</option>
      </select>
      <input
        type="number"
        placeholder="صحة البطارية %"
        onChange={(e) => onChange("batteryHealth", e.target.value)}
      />
      <input
        placeholder="نوع الشاشة"
        onChange={(e) => onChange("screenType", e.target.value)}
      />
    </>
  );
}

export default PhoneFields;
