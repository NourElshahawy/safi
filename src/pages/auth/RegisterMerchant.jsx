/**
 * RegisterMerchant.jsx
 * -----------------------------------------
 * الاستخدام: صفحة تسجيل تاجر واحدة تشتغل مع النوعين (شركة/مستقل) عن طريق
 * route param (:type). كل خطوة بتتحقق من بياناتها قبل ما تكمل للي بعدها،
 * باستخدام validateMerchantStep1 و validateMerchantStep2 من utils/validateForm.js.
 */
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { registerMerchant } from "../../api/authApi";
import {
  validateMerchantStep1,
  validateMerchantStep2,
} from "../../utils/validateForm";

function RegisterMerchant() {
  const { type } = useParams(); // "company" أو "freelance"
  const isCompany = type === "company";
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    storeName: "",
    address: "",
    phone: "",
    email: "",
    commercialRegisterNumber: "",
    authorizedPersonId: null,
    taxCertificate: null,
    freelanceDocument: null,
    iban: "",
    bankName: "",
    cardHolderName: "",
    agreedToTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState("");

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (field, e) => {
    updateField(field, e.target.files[0]);
  };

  const handleNext = () => {
    const stepErrors = validateMerchantStep1(formData, isCompany);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) return;
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const stepErrors = validateMerchantStep2(formData);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) return;

    try {
      await registerMerchant(isCompany ? "company" : "freelancer", formData);
      navigate("/otp-verify", { state: { accountType: "merchant" } });
    } catch (err) {
      setGeneralError("حصل خطأ، حاول تاني");
    }
  };

  return (
    <div>
      <h2>{isCompany ? "تسجيل تاجر - شركة أو مؤسسة" : "تسجيل تاجر - مستقل"}</h2>
      <p>خطوة {step} من 2</p>

      {step === 1 && (
        <div>
          <input
            placeholder="اسم المنشأة"
            value={formData.storeName}
            onChange={(e) => updateField("storeName", e.target.value)}
          />
          {errors.storeName && <p className="error">{errors.storeName}</p>}

          {isCompany && (
            <>
              <input
                placeholder="عنوان المحل"
                value={formData.address}
                onChange={(e) => updateField("address", e.target.value)}
              />
              {errors.address && <p className="error">{errors.address}</p>}
            </>
          )}

          <input
            placeholder="رقم الجوال"
            value={formData.phone}
            onChange={(e) => updateField("phone", e.target.value)}
          />
          {errors.phone && <p className="error">{errors.phone}</p>}

          <input
            placeholder="البريد الإلكتروني"
            value={formData.email}
            onChange={(e) => updateField("email", e.target.value)}
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <input
            placeholder="رقم السجل التجاري"
            value={formData.commercialRegisterNumber}
            onChange={(e) =>
              updateField("commercialRegisterNumber", e.target.value)
            }
          />
          {errors.commercialRegisterNumber && (
            <p className="error">{errors.commercialRegisterNumber}</p>
          )}

          <label>
            هوية الممثل المفوض
            <input
              type="file"
              onChange={(e) => handleFileChange("authorizedPersonId", e)}
            />
          </label>
          {errors.authorizedPersonId && (
            <p className="error">{errors.authorizedPersonId}</p>
          )}

          {isCompany ? (
            <>
              <label>
                شهادة الضريبة
                <input
                  type="file"
                  onChange={(e) => handleFileChange("taxCertificate", e)}
                />
              </label>
              {errors.taxCertificate && (
                <p className="error">{errors.taxCertificate}</p>
              )}
            </>
          ) : (
            <>
              <label>
                وثيقة عمل حر (PDF فقط)
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => handleFileChange("freelanceDocument", e)}
                />
              </label>
              {errors.freelanceDocument && (
                <p className="error">{errors.freelanceDocument}</p>
              )}
            </>
          )}

          <button onClick={handleNext}>التالي</button>
        </div>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit}>
          <input
            placeholder="رقم الآيبان (IBAN)"
            value={formData.iban}
            onChange={(e) => updateField("iban", e.target.value)}
          />
          {errors.iban && <p className="error">{errors.iban}</p>}

          <input
            placeholder="اسم البنك"
            value={formData.bankName}
            onChange={(e) => updateField("bankName", e.target.value)}
          />
          {errors.bankName && <p className="error">{errors.bankName}</p>}

          <input
            placeholder="اسم صاحب الحساب"
            value={formData.cardHolderName}
            onChange={(e) => updateField("cardHolderName", e.target.value)}
          />
          {errors.cardHolderName && (
            <p className="error">{errors.cardHolderName}</p>
          )}

          <label>
            <input
              type="checkbox"
              checked={formData.agreedToTerms}
              onChange={(e) => updateField("agreedToTerms", e.target.checked)}
            />
            أوافق على الشروط والأحكام وسياسة الخصوصية
          </label>
          {errors.agreedToTerms && (
            <p className="error">{errors.agreedToTerms}</p>
          )}

          {generalError && <p className="error">{generalError}</p>}

          <button type="button" onClick={() => setStep(1)}>
            رجوع
          </button>
          <button type="submit">إنشاء الحساب</button>
        </form>
      )}
    </div>
  );
}

export default RegisterMerchant;
