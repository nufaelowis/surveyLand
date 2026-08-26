"use client";
import React from "react";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import InputForm from "@/shared/components/atoms/Input";
import {
  GoPencil,
  MdOutlineEmail,
  TbLockPassword,
  FcGoogle,
  FaGithub,
} from "../../../../../public/assets/icons/icons";
import { FormEvent, useState } from "react";
import { useSignup } from "../../hooks/useSignup";
import { useAlerts } from "@/shared/hooks/useAlert";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { AxiosError } from "axios";

export default function SignupForm() {
  const { mutate, isPending } = useSignup();
  const t = useTranslations();
  const router = useRouter();
  const { successAlert, errorAlert } = useAlerts();

  const [terms, setTerms] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // validation
  const isFormValid =
    form.name.trim() !== "" &&
    form.email.trim() !== "" &&
    form.password.trim() !== "" &&
    form.confirmPassword.trim() !== "" &&
    form.password === form.confirmPassword &&
    terms === true;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirmPassword, ...signupData } = form;
    mutate(signupData, {
      onSuccess: () => {
        sessionStorage.setItem("email-verify", form.email);
        successAlert(t("auth.sign-up.success"));
        router.push("/otp-register");
      },
      onError: (error) => {
        interface ApiError {
          message: string;
        }

        const backendMessage =
          (error as AxiosError<ApiError>).response?.data?.message ||
          error?.message;

        errorAlert(backendMessage || t("auth.sign-up.error"));
      },
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 ds-bg-alt h-full">
      {/* Text blue block */}
      <div className="ds-bg-primary md:col-span-2 flex flex-col justify-center items-center gap-16 py-10">
        <div className="w-[60%] flex flex-col justify-center items-center gap-6">
          <Title
            size="xl"
            variant="basic"
            center={true}
            className="p-0 normal-case font-bold"
          >
            {t("auth.sign-up.title")}
          </Title>
          <Text
            size="lg"
            variant="basic"
            center={true}
            className="p-0 normal-case font-medium"
          >
            {t("auth.sign-up.text")}
          </Text>
          <Button
            variant="outline1"
            tag="link"
            href="/sign-in"
            size="md"
            isRounded={true}
            className="ds-bg w-50 h-10"
          >
            {t("auth.sign-up.signinbutton")}
          </Button>
        </div>
      </div>

      {/* form block */}
      <div className="md:col-span-3 flex flex-col justify-center items-center h-full py-30">
        <div className="w-1/2 flex flex-col justify-center items-center gap-8">
          <Title
            size="xl"
            variant="alt"
            center={true}
            className="p-0 uppercase font-bold"
          >
            {t("auth.sign-up.signuptitle")}
          </Title>
          <div className="flex gap-9 p-5">
            <FcGoogle className="w-9 h-9 cursor-pointer" />
            <FaGithub className="w-9 h-9 cursor-pointer" />
          </div>
          <Text
            size="md"
            variant="secondary"
            center={true}
            className="p-0 normal-case font-regular"
          >
            {t("auth.sign-up.register")}
          </Text>

          <form
            onSubmit={handleSubmit}
            id="signupForm"
            className="w-full flex flex-col justify-center items-center gap-6"
          >
            {/* name input */}
            <div className="w-full relative">
              <span className="absolute z-2">
                <GoPencil className="w-6 h-5 mt-3.25 ms-3 ds-text-disabled" />
              </span>
              <InputForm
                type="text"
                placeholder={t("auth.sign-up.nameinput")}
                name="name" // Fixed: changed from "text" to "name"
                value={form.name}
                autoComplete="name"
                onChange={handleChange}
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-10 py-4 z-1"
              />
            </div>

            {/* email input */}
            <div className="w-full relative">
              <span className="absolute z-2">
                <MdOutlineEmail className="w-6 h-5 mt-3.25 ms-3 ds-text-disabled" />
              </span>
              <InputForm
                type="email"
                placeholder={t("auth.sign-up.emailinput")}
                name="email"
                value={form.email}
                autoComplete="email"
                onChange={handleChange}
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-10 py-4 z-1"
              />
            </div>

            {/* password input */}
            <div className="w-full relative">
              <span className="absolute z-2">
                <TbLockPassword className="w-6 h-5 mt-3.25 ms-3 ds-text-disabled" />
              </span>
              <InputForm
                type="password"
                placeholder={t("auth.sign-up.passwordinput")}
                name="password"
                value={form.password}
                autoComplete="new-password"
                onChange={handleChange}
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-10 py-4 z-1"
              />
            </div>

            {/* confirm password */}
            <div className="w-full relative">
              <span className="absolute z-2">
                <TbLockPassword className="w-6 h-5 mt-3.25 ms-3 ds-text-disabled" />
              </span>
              <InputForm
                type="password"
                placeholder={t("auth.sign-up.confirmpasswordinput")}
                name="confirmPassword"
                value={form.confirmPassword}
                autoComplete="new-password"
                onChange={handleChange}
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-10 py-4 z-1"
              />
            </div>

            {/* Terms Checkbox */}
            <div className="flex flex-row justify-start w-full">
              <div className="flex flex-row gap-1">
                <input
                  type="checkbox"
                  id="agree"
                  checked={terms}
                  onChange={(e) => setTerms(e.target.checked)}
                  className="w-4 h-4 ds-text-disabled cursor-pointer text-center"
                />
                <label
                  htmlFor="agree"
                  className="ds-text-secondary ds-text-sm cursor-pointer select-none text-center"
                >
                  {t("auth.sign-up.agreewith")}
                </label>
              </div>

              <Text
                size="sm"
                variant="alt"
                className="p-0 normal-case font-regular ml-1"
                center
              >
                {t("auth.sign-up.terms")}
              </Text>
            </div>

            {/* submit button */}
            <div className="w-full">
              <Button
                type="submit"
                variant="primary"
                size="md"
                isRounded={true}
                disabled={!isFormValid || isPending} // Disables if form is invalid or currently loading
                className="w-50 h-10 ds-text-white disabled:opacity-50 disabled:cursor-not-allowed transitions-all duration-200"
              >
                {isPending
                  ? t("auth.sign-up.loading")
                  : t("auth.sign-up.signupbutton")}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
