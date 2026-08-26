"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import { useAlerts } from "@/shared/hooks/useAlert";
import { useForgotPassword } from "../hooks/useForgotPassword";

export default function OTPForgetForm() {
  const t = useTranslations();
  const { successAlert, errorAlert } = useAlerts();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(120);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const { mutate: mutateResend, isPending: isPendingResend } =
    useForgotPassword();

  useEffect(() => {
    if (timeLeft <= 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCanResend(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);
  useEffect(() => {
    inputRefs.current[0]?.focus();
    const storedEmail = sessionStorage.getItem("resetEmail");
    if (storedEmail) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEmail(storedEmail);
    }
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(0, 1);
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (/^\d+$/.test(pastedData)) {
      const digits = pastedData.split("");
      const newOtp = [...otp];
      digits.forEach((digit, idx) => {
        if (idx < 6) newOtp[idx] = digit;
      });
      setOtp(newOtp);
      const lastIndex = Math.min(digits.length - 1, 5);
      inputRefs.current[lastIndex]?.focus();
    }
  };

  const resetOtp = () => {
    setOtp(["", "", "", "", "", ""]);
    inputRefs.current[0]?.focus();
  };

  const handleSubmit = () => {
    const otpCode = otp.join("");
    const expectedOtp = sessionStorage.getItem("actual_otp");

    if (expectedOtp && otpCode === expectedOtp) {
      successAlert(t("auth.otp.success"));
      sessionStorage.setItem("reset_otp", otpCode);
      sessionStorage.removeItem("actual_otp");
      router.push("/new-password");
    } else {
      errorAlert(t("auth.otp.error"));
      resetOtp();
    }
  };

  const handleResend = () => {
    mutateResend(
      { email: email },
      {
        onSuccess: (response) => {
          sessionStorage.setItem("actual_otp", response.data.otp);
          setTimeLeft(120);
          setCanResend(false);
          successAlert(t("auth.otp.newOtpSucceeded"));
        },
        onError: () => {
          errorAlert(t("auth.otp.newOtpFailed"));
        },
      },
    );
  };

  const isComplete = otp.join("").length === 6;

  return (
    <div className="w-full min-h-screen flex items-center justify-center px-4 py-4">
      <div className="w-full flex flex-col items-center gap-8">
        <div className="text-center flex flex-col gap-2">
          <Title size="xxl" variant="primary" center className="font-bold">
            {t("auth.otp.verify-title")}
          </Title>
          <Text size="lg" variant="secondary" center className="font-medium">
            {t("auth.otp.code-sent")}
          </Text>
        </div>

        <div dir="ltr" className="w-full flex justify-center gap-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={index === 0 ? handlePaste : undefined}
              autoFocus={index === 0}
              aria-label={`OTP digit ${index + 1}`}
              className={[
                "w-10 lg:w-15 h-10 lg:h-15",
                "text-center text-2xl font-bold",
                "ds-bg-form rounded-md",
                "ds-border-secondary transition-all duration-200",
              ].join(" ")}
            />
          ))}
        </div>

        <div className="text-center">
          {!canResend ? (
            <div className="flex items-center gap-2 justify-center">
              <Text size="sm" variant="secondary" className="p-0">
                {t("auth.otp.codeExpireIn")} {formatTime(timeLeft)}
              </Text>
            </div>
          ) : (
            <div className="flex items-center gap-2 justify-center">
              <Text size="sm" variant="secondary" className="p-0">
                {t("auth.otp.codeExpired")}
              </Text>
            </div>
          )}
        </div>

        <Button
          disabled={!isComplete}
          onClick={handleSubmit}
          size="md"
          variant="primary"
          className="w-70 lg:w-100 h-10 rounded-md ds-text-white"
        >
          {t("auth.otp.verify-button")}
        </Button>
        <Button
          disabled={!canResend}
          onClick={handleResend}
          size="md"
          variant="outline1"
          className="w-70 lg:w-100 h-10 rounded-md ds-border-sm"
        >
          {isPendingResend ? t("auth.otp.resending") : t("auth.otp.sendAgain")}
        </Button>
      </div>
    </div>
  );
}
