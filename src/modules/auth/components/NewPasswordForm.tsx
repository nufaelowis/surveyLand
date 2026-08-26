"use client";
import useNewPassword from "../hooks/useNewPassword";
import Button from "@/shared/components/atoms/Button";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";
import InputForm from "@/shared/components/atoms/Input";
import { useEffect, useState } from "react";
import { useAlerts } from "@/shared/hooks/useAlert";
import { useRouter } from "next/navigation";
import { TbLockPassword } from "@/assets/icons/icons";
import Title from "@/shared/components/atoms/Title";

export default function NewPasswordForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const { successAlert, errorAlert } = useAlerts();
  const [otp, setOtp] = useState("");
  const t = useTranslations();
  const { mutate, isPending } = useNewPassword();
  const [form, setForm] = useState({
    password: "",
    confirmPassword: "",
  });
  useEffect(() => {
    const storedEmail = sessionStorage.getItem("resetEmail");
    if (storedEmail) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEmail(storedEmail);
    }
    const storedOtp = sessionStorage.getItem("reset_otp");
    if (storedOtp) {
      setOtp(storedOtp);
    }
  }, []);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      errorAlert(t("auth.new-password.notMatch"));
      return;
    }
    mutate(
      {
        email: email || "",
        otp: otp || "",
        newPassword: form.password,
      },

      {
        onSuccess: () => {
          successAlert(t("auth.new-password.success"));
          sessionStorage.removeItem("resetEmail");
          sessionStorage.removeItem("reset_otp");
          router.push("/done");
        },
        onError: () => {
          errorAlert(t("auth.new-password.error"));
        },
      },
    );
  };

  return (
    <div className="w-full h-screen flex-1 flex justify-center items-center">
      <form onSubmit={handleSubmit} className="flex flex-col gap-y-6">
        <Title center={true} size="xxl" className="max-w-full font-semibold">
          {t("auth.new-password.title")}
        </Title>
        <Text center={true} size="lg" className="mx-auto w-[70%]">
          {t("auth.new-password.subtitle")}
        </Text>
        <div className="relative w-[70%] mx-auto h-12">
          <TbLockPassword className="absolute z-10 mt-4 ml-4 text-xl ds-text-disabled" />
          <InputForm
            type="password"
            name="password"
            placeholder={t("auth.new-password.password")}
            onChange={handleChange}
            className="border-none ds-bg-form py-7 px-12"
          />
        </div>

        <div className="relative w-[70%] mx-auto h-12">
          <TbLockPassword className="absolute z-10 mt-4 ml-4 text-xl ds-text-disabled" />
          <InputForm
            type="password"
            name="confirmPassword"
            placeholder={t("auth.new-password.confirmPassword")}
            onChange={handleChange}
            className="border-none ds-bg-form py-7 px-12"
          />
        </div>

        <Text variant="disabled" size="sm" className="w-[70%] mx-auto">
          {t("auth.new-password.text")}
        </Text>
        <Button
          disabled={form.password === "" || form.confirmPassword === ""}
          type="submit"
          className="w-[70%] mx-auto h-10 ds-text-white"
        >
          {isPending
            ? t("auth.new-password.btnLoading")
            : t("auth.new-password.btnReset")}
        </Button>
      </form>
    </div>
  );
}
