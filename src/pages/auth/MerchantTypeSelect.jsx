/**
 * MerchantTypeSelect.jsx
 * -----------------------------------------
 * الاستخدام: صفحة اختيار نوع التاجر بعد الدخول من "انضم كتاجر" في الفوتر.
 * كل زر بيوجه لنفس صفحة الويزارد (RegisterMerchant.jsx) بس بنوع مختلف
 * عن طريق الـ route param، عشان نتجنب تكرار الويزارد مرتين.
 */
import { useNavigate } from "react-router-dom";

function MerchantTypeSelect() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>ابدأ بيع أجهزتك المستعملة بثقة مع صافي</h2>
      <p>اختار نوع الحساب اللي يناسبك</p>

      <div className="merchant-type-options">
        <button onClick={() => navigate("/merchant/register/company")}>
          تاجر شركة أو مؤسسة
        </button>
        <button onClick={() => navigate("/merchant/register/freelance")}>
          تاجر مستقل (صاحب وثيقة عمل حر)
        </button>
      </div>
    </div>
  );
}

export default MerchantTypeSelect;