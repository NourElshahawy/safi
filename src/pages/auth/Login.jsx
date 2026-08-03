// src/pages/auth/Login.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginRequest } from "../../api/authApi";

function Login() {
  const [identifier, setIdentifier] = useState(""); // رقم الجوال أو الإيميل
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!identifier.trim()) {
      setError("أدخل رقم الجوال أو البريد الإلكتروني");
      return;
    }

    try {
      await loginRequest({ identifier });
      // بعد ما السيرفر يبعت الكود، ننتقل لصفحة التحقق
      navigate("/otp-verify", { state: { accountType: "user", identifier } });
    } catch (err) {
      setError("بيانات الدخول غير صحيحة");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>تسجيل الدخول</h2>

      <input
        placeholder="رقم الجوال أو البريد الإلكتروني"
        value={identifier}
        onChange={(e) => setIdentifier(e.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <button type="submit">تسجيل الدخول</button>

      <p>
        مش عندك حساب؟ <Link to="/register">سجل دلوقتي</Link>
      </p>
    </form>
  );
}

export default Login;