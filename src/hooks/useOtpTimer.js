/**
 * useOtpTimer.js
 * -----------------------------------------
 * الاستخدام: عداد تنازلي (60 ثانية افتراضياً) لتعطيل زر "إعادة إرسال الرمز"
 * لحد ما الوقت يخلص. مستخدم في صفحة OtpVerify.jsx.
 *
 * الاستخدام: const { secondsLeft, canResend, restart } = useOtpTimer();
 */
import { useState, useEffect, useCallback } from "react";

const RESEND_DELAY = 60; // ثانية

export function useOtpTimer() {
  const [secondsLeft, setSecondsLeft] = useState(RESEND_DELAY);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const restart = useCallback(() => {
    setSecondsLeft(RESEND_DELAY);
    setCanResend(false);
  }, []);

  return { secondsLeft, canResend, restart };
}
