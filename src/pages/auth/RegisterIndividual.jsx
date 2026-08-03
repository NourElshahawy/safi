// src/pages/auth/RegisterIndividual.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerIndividual } from "../../api/authApi";
import { validateEmail, validatePhone } from "../../utils/validateForm";

function RegisterIndividual() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    agreedToTerms: false,
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "الاسم الكامل مطلوب";
    if (!validateEmail(formData.email)) newErrors.email = "البريد الإلكتروني غير صحيح";
    if (!validatePhone(formData.phone)) newErrors.phone = "رقم الجوال غير صحيح";
    if (!formData.agreedToTerms) newErrors.terms = "لازم توافق على الشروط والأحكام";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await registerIndividual(formData);
      navigate("/otp-verify", { state: { accountType: "user" } });
    } catch (err) {
      setErrors({ general: "حصل خطأ، حاول تاني" });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>إنشاء حساب جديد</h2>

      <input
        placeholder="الاسم الكامل"
        value={formData.fullName}
        onChange={(e) => updateField("fullName", e.target.value)}
      />
      {errors.fullName && <p className="error">{errors.fullName}</p>}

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

      {/* رفع الهوية - ممكن تضيفه بعدين كـ input type="file" */}

      <label>
        <input
          type="checkbox"
          checked={formData.agreedToTerms}
          onChange={(e) => updateField("agreedToTerms", e.target.checked)}
        />
        أوافق على الشروط والأحكام وسياسة الخصوصية
      </label>
      {errors.terms && <p className="error">{errors.terms}</p>}

      {errors.general && <p className="error">{errors.general}</p>}

      <button type="submit">إنشاء الحساب</button>

      <p>
        عندك حساب بالفعل؟ <Link to="/login">سجل دخولك</Link>
      </p>
    </form>
  );
}

export default RegisterIndividual;