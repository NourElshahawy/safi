/**
 * OtpVerify.jsx
 * -----------------------------------------
 * الاستخدام: صفحة إدخال رمز OTP بعد التسجيل، مشتركة بين المستخدم والتاجر.
 * لو تاجر: بيتوجه للوحة تحكمه (هيشوف حالة "قيد المراجعة" لو لسه مش معتمد).
 * لو مستخدم عادي: بيتوجه للصفحة الرئيسية.
 * بيستخدم hooks/useOtpTimer.js لعداد إعادة الإرسال.
 */
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { resendOtp } from "../../api/authApi";
import { useOtpTimer } from "../../hooks/useOtpTimer";

function OtpVerify() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { accountType } = location.state || {}; // "user" أو "merchant"
  const { secondsLeft, canResend, restart } = useOtpTimer();

  const handleVerify = () => {
    // TEMP: كود ثابت 123456 لحد ما نفعل نظام OTP الحقيقي مع السيرفر
    if (code !== "123456") {
      setError("رمز التحقق غير صحيح");
      return;
    }

    if (accountType === "merchant") {
      navigate("/merchant/dashboard");
    } else {
      navigate("/");
    }
  };

  const handleResend = async () => {
    await resendOtp();
    restart();
  };

  return (
    <div>
      <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="أدخل الكود" />
      {error && <p className="error">{error}</p>}
      <button onClick={handleVerify}>تفعيل الحساب</button>
      <button disabled={!canResend} onClick={handleResend}>
        {canResend ? "إعادة إرسال الرمز" : `إعادة الإرسال بعد ${secondsLeft} ثانية`}
      </button>
    </div>
  );
}

export default OtpVerify;
