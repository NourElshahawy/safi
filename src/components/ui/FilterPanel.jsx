/**
 * FilterPanel.jsx
 * -----------------------------------------
 * الاستخدام: عرض عناصر التحكم بالفلاتر (تصنيف، سعر، حالة المنتج، رتبة التاجر).
 * ملحوظة مهمة: الكومبوننت ده مش بيفلتر بنفسه - بس بيبلغ التغيير عن طريق onFilterChange.
 * الفلترة الفعلية موجودة في services/productService.js عن طريق hooks/useProductFilters.js.
 */
function FilterPanel({ filters, onFilterChange, onApply, onReset }) {
  return (
    <div className="filter-panel">
      <div className="filter-group">
        <label>التصنيف</label>
        {/* dropdown / checkboxes حسب الأقسام المتاحة */}
      </div>

      <div className="filter-group">
        <label>نطاق السعر</label>
        <input
          type="number"
          placeholder="من"
          onChange={(e) => onFilterChange("priceFrom", e.target.value)}
        />
        <input
          type="number"
          placeholder="إلى"
          onChange={(e) => onFilterChange("priceTo", e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label>حالة المنتج</label>
        {/* checkboxes لحالات المنتج المختلفة */}
      </div>

      <div className="filter-group">
        <label>رتبة التاجر</label>
        {/* checkboxes لرتب التجار المختلفة */}
      </div>

      <button onClick={onApply}>تطبيق</button>
      <button onClick={onReset}>إعادة تعيين</button>
    </div>
  );
}

export default FilterPanel;
