"use client";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import InputForm from "@/shared/components/atoms/Input";
import {
  MdOutlineEmail,
  TbLockPassword,
  FaGithub,
  FcGoogle,
} from "@/assets/icons/icons";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { useLogin } from "../hooks/useLogin";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
export default function LoginForm() {
  const { mutate, isPending } = useLogin();
  const t = useTranslations();
  const [rememberMe, setRememberMe] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const router = useRouter();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => {
        successAlert(t("auth.sign-in.success"));
        router.push("/");
      },
      onError: () => {
        errorAlert(t("auth.sign-in.error"));
      },
    });
  };
  return (
    <div className="w-full h-screen flex flex-col md:flex-row gap-3">
      {/* Sign In Form */}
      <div className="w-full md:w-3/5 h-full flex flex-col justify-center items-center">
        <div className="w-full md:w-1/2 px-4 md:px-0 flex flex-col justify-center items-center gap-6">
          <Title
            size="xxl"
            variant="alt"
            center={true}
            className="p-0 uppercase font-bold mt-4 md:mt-0"
          >
            {t("auth.sign-in.signintitle")}
          </Title>
          <div className="flex gap-9 p-4">
            <FcGoogle className="w-9 h-9 cursor-pointer" />
            <FaGithub className="w-9 h-9 cursor-pointer" />
          </div>
          <div className="w-full flex flex-col justify-center items-center gap-10">
            <div className="w-full flex flex-col justify-center items-center gap-4">
              <Text
                size="md"
                variant="secondary"
                center={true}
                className="p-0 normal-case font-regular"
              >
                {t("auth.sign-in.register")}
              </Text>
              <form
                onSubmit={handleSubmit}
                id="loginForm"
                className="w-full flex flex-col justify-center items-center gap-6"
              >
                <div className="w-full relative">
                  <span className="absolute z-2">
                    <MdOutlineEmail className="w-6 h-5 mt-3.25 ms-3 ds-text-disabled" />
                  </span>
                  <InputForm
                    type="text"
                    placeholder={t("auth.sign-in.emailinput")}
                    name="email"
                    onChange={handleChange}
                    className="w-full h-12 ds-bg-form border-none rounded-2xl px-10 py-4 z-1"
                  />
                </div>
                <div className="w-full flex flex-col gap-2">
                  <div className="w-full relative">
                    <span className="absolute z-2">
                      <TbLockPassword className="w-6 h-5 mt-3.25 ms-3 ds-text-disabled" />
                    </span>
                    <InputForm
                      type="password"
                      placeholder={t("auth.sign-in.passwordinput")}
                      name="password"
                      onChange={handleChange}
                      className="w-full h-12 ds-bg-form border-none rounded-2xl px-10 py-4 z-1"
                    />
                  </div>
                  <div className="flex flex-row justify-between px-2">
                    <div className="flex flex-row gap-1">
                      <input
                        type="checkbox"
                        id="remember"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 ds-text-disabled"
                      />
                      <label
                        htmlFor="remember"
                        className="ds-text-secondary ds-text-sm"
                      >
                        {t("auth.sign-in.remember")}
                      </label>
                    </div>
                    <Link href={"/forget"}>
                      <Text
                        size="sm"
                        variant="alt"
                        className="p-0 normal-case font-regular"
                      >
                        {t("auth.sign-in.forget")}
                      </Text>
                    </Link>
                  </div>
                </div>
              </form>
            </div>
            <div className="w-full">
              <Button
                form="loginForm"
                type="submit"
                variant="primary"
                size="md"
                isRounded={true}
                className="w-full md:w-50 h-10 ds-text-white cursor-pointer"
              >
                {isPending
                  ? t("auth.sign-in.loading")
                  : t("auth.sign-in.signinbutton")}
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Change To Sign Up  */}
      <div className="ds-bg-primary w-full md:w-2/5 px-4 md:px-0 h-full flex flex-col justify-center items-center gap-16">
        <div className="w-[60%] flex flex-col justify-center items-center gap-6">
          <Title
            size="xxl"
            variant="basic"
            center={true}
            className="p-0 normal-case font-bold"
          >
            {t("auth.sign-in.title")}
          </Title>
          <Text
            size="lg"
            variant="basic"
            center={true}
            className="p-0 normal-case font-semibold"
          >
            {t("auth.sign-in.text")}
          </Text>
        </div>
        <div className="w-full">
          <Button
            onClick={() => router.push("/sign-up")}
            variant="outline1"
            tag="button"
            size="md"
            isRounded={true}
            className="ds-bg w-full md:w-50 h-10 mb-4 md:mb-0 cursor-pointer"
          >
            {t("auth.sign-in.signupbutton")}
          </Button>
        </div>
      </div>
    </div>
  );
}
