"use client";
import React, { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import InputBlock from "@/modules/dashboard/components/molecules/InputBlock";
import Button from "@/shared/components/atoms/Button";
import Text from "@/shared/components/atoms/Text";
import { upload } from "@/assets/icons/icons";
import Image from "next/image";
import { useCreateSurvey } from "@/modules/dashboard/hooks/useCreatSurvey";
import { useAlerts } from "@/shared/hooks/useAlert";

const MAX_FILE_SIZE = 1 * 1024 * 1024;

export default function CreateForm() {
  const t = useTranslations();
  const { successAlert, errorAlert } = useAlerts();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { mutate, isPending } = useCreateSurvey();

  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (selected.size > MAX_FILE_SIZE) {
      errorAlert("File too large", "Please choose an image up to 1MB.");
      e.target.value = "";
      return;
    }

    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
  }

  function createHandler(e: React.FormEvent) {
    e.preventDefault();

    if (!form.title || !form.description || !form.deadline) {
      errorAlert("Missing information", "Please fill in all the fields.");
      return;
    }

    if (!file) {
      errorAlert("Missing cover", "Please choose a cover image.");
      return;
    }

    mutate(
      { ...form, file },
      {
        onSuccess: () => {
          successAlert("Survey created successfully");
          router.push("/dashboard");
        },
        onError: (error: Error) => {
          errorAlert("Something went wrong", error.message);
        },
      },
    );
  }

  return (
    <form onSubmit={createHandler} className="flex flex-col gap-4 w-full items-start!">
      <div className="w-full flex flex-col lg:flex-row lg:items-center gap-4">
        {/* Left: Form fields */}
        <div className="w-full lg:w-3/5 ds-bg flex flex-col gap-6 p-4.5 rounded-md">
          <InputBlock
            type="text"
            name="title"
            label={t("createSurvey.form.input1.label")}
            description={t("createSurvey.form.input1.description")}
            placeholder={t("createSurvey.form.input1.placeholder")}
            value={form.title}
            onChange={handleChange}
          />
          <InputBlock
            type="textarea"
            name="description"
            label={t("createSurvey.form.input2.label")}
            description={t("createSurvey.form.input2.description")}
            placeholder={t("createSurvey.form.input2.placeholder")}
            value={form.description}
            onChange={handleChange}
          />
          <InputBlock
            type="date"
            name="deadline"
            label={t("createSurvey.form.input3.label")}
            description={t("createSurvey.form.input3.description")}
            placeholder={t("createSurvey.form.input3.placeholder")}
            value={form.deadline}
            onChange={handleChange}
          />
        </div>

        {/* Right: Upload / Preview */}
        <div className="w-full lg:w-2/5 ds-bg flex flex-col justify-center items-center gap-3 ds-bg-light-blue rounded-lg .ds-text-black! p-5">
          {previewUrl ? (
            <Image
              src={previewUrl}
              alt="Cover preview"
              width={200}
              height={200}
              className="w-40 h-40 object-cover rounded-md"
            />
          ) : (
            <Image src={upload} alt="" />
          )}
          <Text size="sm" variant="black">
            {t("createSurvey.form.uploadTitle")}
          </Text>
          <Text size="sm" variant="black">
            {t("createSurvey.form.or")}
          </Text>
          <Button
            type="button"
            variant="outline3"
            onClick={() => fileInputRef.current?.click()} size="sm">
            {t("createSurvey.form.choose")}
          </Button>
          <input
            ref={fileInputRef}
            name="file"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
          <Text size="sm">
            {file ? file.name : t("createSurvey.form.uploadDescription")}
          </Text>
        </div>
      </div>

      <Button
        type="submit"
        center={false}
        loading={isPending}
        disabled={isPending} size="md">
        {isPending ? "Creating..." : t("createSurvey.btn")}
      </Button>
    </form>
  );
}
