"use client";

import Button from "@/shared/components/atoms/Button";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import { useEffect, useRef, useState } from "react";
import { useVerifyOTP } from "../../hooks/useVerifyOTP";
import { useResendOTP } from "../../hooks/useResendOTP";
import { useAlerts } from "@/shared/hooks/useAlert";
import { useRouter } from "next/navigation";
import { TokenService } from "@/services/tokenService";
import { useTranslations } from "next-intl";

export default function VerifyOTPRegister() {
  const t = useTranslations();
  const { successAlert, errorAlert } = useAlerts();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(120);
  const [canResend, setCanResend] = useState(false);
  const [email, setEmail] = useState("");
  const isOtpComplete = otp.every((digit) => digit !== "");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const router = useRouter();
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };
  useEffect(() => {
    inputRefs.current[0]?.focus();
    const storedEmail = sessionStorage.getItem("email-verify");
    if (storedEmail) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEmail(storedEmail);
    }
  }, []);
  useEffect(() => {
    if (timeLeft <= 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCanResend(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const { mutate: mutateVerify, isPending: isPendingVerify } = useVerifyOTP();
  const { mutate: mutateResend, isPending: isPendingResend } = useResendOTP();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 1);
    setOtp((prev) => {
      const newOtp = [...prev];
      newOtp[index] = value;
      return newOtp;
    });
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };
  const handleResend = () => {
    mutateResend(
      { data: { email: email } },
      {
        onSuccess: () => {
          setTimeLeft(120);
          setCanResend(false);
          successAlert(t("auth.otp-register.newOtpSucceeded"));
        },
        onError: () => {
          errorAlert(t("auth.otp-register.newOtpFailed"));
        },
      },
    );
  };
  const handleVerify = () => {
    const otpCode = otp.join("");

    mutateVerify(
      { data: { email: email, otp: otpCode } },
      {
        onSuccess: (response) => {
          TokenService.setToken(response.data.accessToken);
          successAlert(t("auth.otp-register.accountVerified"));
          router.push("/");
        },
        onError: () => {
          errorAlert(t("auth.otp-register.verificationFailed"));
        },
      },
    );
  };

  return (
    <div className="w-full h-full flex flex-row justify-center items-center">
      <div className="flex flex-col justify-center items-center gap-5">
        <Title
          size="xxl"
          variant="primary"
          className="font-semibold max-w-full px-1 text-center"
        >
          {t("auth.otp-register.verifyForRegister")}
        </Title>
        <Text
          size="lg"
          variant="secondary"
          className="font-medium max-w-full px-1 text-center"
        >
          {t("auth.otp-register.digitsSent")}
        </Text>
        <div dir="ltr" className="flex flex-row gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              maxLength={1}
              inputMode="numeric"
              autoComplete="one-time-code"
              className="ds-bg-form ds-border-secondary rounded-md w-10 lg:w-15 h-10 lg:h-15 flex justify-center items-center text-center ds-text-xl"
              onKeyDown={(e) => handleKeyDown(e, index)}
              value={digit}
              onChange={(e) => handleChange(e, index)}
            />
          ))}
        </div>
        <div className="text-center">
          {!canResend ? (
            <div className="flex items-center gap-2 justify-center">
              <Text size="sm" variant="secondary" className="font-normal">
                {t("auth.otp-register.codeExpireIn")} {formatTime(timeLeft)}
              </Text>
            </div>
          ) : (
            <Text size="sm" variant="secondary" className="font-normal">
              {t("auth.otp-register.codeExpired")}
            </Text>
          )}
        </div>
        <Button
          disabled={!isOtpComplete}
          onClick={handleVerify}
          size="md"
          variant="primary"
          className="w-70 lg:w-100 h-10 rounded-md ds-text-white"
        >
          {isPendingVerify
            ? t("auth.otp-register.verifying")
            : t("auth.otp-register.verify")}
        </Button>
        <Button
          disabled={!canResend}
          onClick={handleResend}
          size="md"
          variant="outline1"
          className="w-70 lg:w-100 h-10 rounded-md ds-border-sm"
        >
          {isPendingResend
            ? t("auth.otp-register.resending")
            : t("auth.otp-register.sendAgain")}
        </Button>
      </div>
    </div>
  );
}
