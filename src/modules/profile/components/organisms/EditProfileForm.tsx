"use client";
import React, { useState, useRef, ChangeEvent, useEffect } from "react";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import InputForm from "@/shared/components/atoms/Input";
import AvatarSection from "../molecules/AvatarSection";
import FormField from "../molecules/FormField";
import { useUpdateProfile } from "../../hooks/useUpdateProfile";
import { useGetProfile } from "../../hooks/useGetProfile";
import { successAlert, errorAlert } from "@/shared/utils/sweetAlert";
import { UpdateProfilePayload } from "../../api/updateProfile";
import { useTranslations } from "next-intl";
import { useQueryClient } from "@tanstack/react-query";
import { useProfileContext } from "@/providers/ProfileProvider";

export default function EditProfileForm() {
  const { setAvatarUrl } = useProfileContext();

  const t = useTranslations("dashboard.profile");
  const { mutate, isPending } = useUpdateProfile();
  const { data } = useGetProfile();
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    name: "",

    password: "",
  });

  const [avatar, setAvatar] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

 useEffect(() => {
   if (data) {
    // eslint-disable-next-line react-hooks/set-state-in-effect
     setForm((prev) => ({
       ...prev,
       name: data.name ?? "",
       email: data.email ?? "",
     }));
     const imageUrl = data.image?.includes("empty-user") ? null : data.image;
     setAvatar(imageUrl ?? null);
   }
 }, [data]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAvatarUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result as string;
      setAvatar(url);
      setAvatarUrl(url);
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setAvatar(null);
    setAvatarUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: UpdateProfilePayload = {
      name: form.name,
      password: form.password.trim() ? form.password : undefined,
      image: avatarFile || undefined,
    };

    if (form.password.trim()) payload.password = form.password;

    mutate(payload as UpdateProfilePayload, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["profile"] });
        successAlert(t("successMessage"));
      },
      onError: (
        error: Error & { response?: { data?: { message?: string } } },
      ) => {
        const msg =
          (error as { response?: { data?: { message?: string } } })?.response
            ?.data?.message || error?.message;
        errorAlert(msg || t("errorMessage"));
      },
    });
  };

  return (
    <div className="w-full">
      <div className="ds-bg rounded-2xl shadow-sm p-8 mt-5">
        {/* Header */}
        <div className="mb-8 text-start">
          <Title size="xl" variant="dark" className="font-semibold mb-2">
            {t("title")}
          </Title>
          <Text size="md" variant="secondary" center={false}>
            {t("subtitle")}
          </Text>
        </div>

        {/* Avatar */}
        <AvatarSection
          avatar={avatar}
          fileInputRef={fileInputRef}
          onUpload={handleAvatarUpload}
          onRemove={handleRemovePhoto}
          uploadLabel={t("uploadPhoto")}
          removeLabel={t("removePhoto")}
        />

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label={t("userName")} htmlFor="name">
              <InputForm
                id="name"
                type="text"
                name="name"
                placeholder="Frederick Hane"
                value={form.name}
                onChange={handleChange}
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-4"
              />
            </FormField>
            <FormField label={t("password")} htmlFor="password">
              <InputForm
                id="password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="********"
                className="w-full h-12 ds-bg-form border-none rounded-2xl px-4 pr-12"
              />
            </FormField>
          </div>

          {/* Save */}
          <div className="mt-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              center={false}
              disabled={isPending}
              className="h-10 px-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? t("saving") : t("saveChanges")}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
