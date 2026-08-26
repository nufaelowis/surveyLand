"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import Input from "@/shared/components/atoms/Input";
import { useForgotPassword } from "../../hooks/useForgotPassword";
import { AxiosError } from "axios";
import { useAlerts } from "@/shared/hooks/useAlert";
import { MdOutlineEmail, ArrowLeft } from "@/assets/icons/icons";

export default function ForgotPasswordForm() {
  const t = useTranslations();
  const { successAlert, errorAlert } = useAlerts();
  const router = useRouter();
  const [email, setEmail] = useState("");

  const { mutate: forgotPassword, isPending } = useForgotPassword();

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleBack = () => {
    router.push("/sign-in");
  };

  const handleSubmit = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      errorAlert(t("auth.forget.email-required"));
      return;
    }
    if (!emailRegex.test(email)) {
      errorAlert(t("auth.forget.email-invalid"));
      return;
    }

    forgotPassword(
      { email },
      {
        onSuccess: (response) => {
          if (response.success) {
            // Store the OTP from the response
            if (response.data?.otp) {
              sessionStorage.setItem("actual_otp", response.data.otp);
            }

            successAlert(response.message || t("auth.forget.success"));
            sessionStorage.setItem("resetEmail", email);
            router.push("/otp-forget");
          } else {
            errorAlert(response.message || t("auth.forget.error"));
          }
        },
        onError: (error) => {
          interface ApiError {
            message: string;
          }
          const errorMessage =
            (error as AxiosError<ApiError>).response?.data?.message ||
            t("auth.forget.error");
          errorAlert(errorMessage);
        },
      },
    );
  };

  return (
    <div className="w-full h-screen flex flex-col md:flex-row gap-3">
      <div className="w-full md:w-full h-full flex flex-col justify-center items-center">
        <div className="w-full md:w-1/2 px-4 md:px-0 flex flex-col justify-center items-center gap-6">
          <Title
            size="xxl"
            variant="primary"
            center={true}
            className="p-0 normal-case font-bold mt-4 md:mt-0">
            {t("auth.forget.title")}
          </Title>

          <div className="w-full flex flex-col justify-center items-center gap-3">
            <div className="w-full flex flex-col justify-center items-center gap-4">
              <Text
                size="md"
                variant="secondary"
                center={true}
                className="p-0 normal-case font-bold">
                {t("auth.forget.description")}
              </Text>

              <div className="w-full lg:w-100 my-6 relative">
                <span className="absolute z-2">
                  <MdOutlineEmail className="w-6 h-5 mt-3.5 ms-3 ds-text-disabled" />
                </span>
                <Input
                  type="email"
                  name="email"
                  value={email}
                  onChange={handleEmailChange}
                  placeholder={t("auth.forget.email-placeholder")}
                  disabled={isPending}
                  autoFocus={true}
                  className="w-full lg:w-100 h-12 px-10 ds-bg-form border-2 border-gray-200 rounded-md 
                           focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                           transition-all duration-200"
                />
              </div>
            </div>

            <div className="w-full flex flex-col gap-5">
              <Button
                onClick={handleSubmit}
                variant="primary"
                size="md"
                isRounded={true}
                className="w-100 h-10 ds-text-white cursor-pointer rounded-md"
                disabled={isPending || !email}>
                {isPending
                  ? t("auth.forget.sending")
                  : t("auth.forget.send-button")}
              </Button>

              <Button
                onClick={handleBack}
                variant="secondary"
                size="md"
                isRounded={true}
                className="w-fit ds-text-primary border-none h-10 cursor-pointer p-0"
                disabled={isPending}>
                <ArrowLeft />
                {t("auth.forget.back-to-login")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
