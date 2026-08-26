"use client";

import { useTranslations } from "next-intl";
import { Send } from "lucide-react";
import Title from "@/shared/components/atoms/Title";
import Button from "@/shared/components/atoms/Button";
import FormField from "../molecules/FormField";
import { airplane } from "@/assets/images/images";
import Images from "@/shared/components/atoms/Images";

export default function ContactForm() {
  const t = useTranslations("contactPage.form");

  return (
    <div className="relative flex flex-col h-full">
      <div
        aria-hidden="true"
        className="absolute -top-40 end-0 z-0 pointer-events-none">
        <Images
          src={airplane}
          alt=""
          width={380}
          height={144}
          className="w-[360px] h-auto"
        />
      </div>

      <form className="ds-bg ds-rounded-2xl ds-shadow-md p-6 flex flex-col gap-5 relative z-10 flex-1">
        <Title
          size="md"
          variant="dark"
          center={false}
          className="p-0 font-bold">
          {t("heading")}
        </Title>

        <FormField
          label={t("nameLabel")}
          placeholder={t("namePlaceholder")}
          type="text"
        />
        <FormField
          label={t("emailLabel")}
          placeholder={t("emailPlaceholder")}
          type="email"
        />
        <FormField
          label={t("subjectLabel")}
          placeholder={t("subjectPlaceholder")}
          type="text"
        />
        <FormField
          label={t("messageLabel")}
          placeholder={t("messagePlaceholder")}
          type="textarea"
          rows={5}
        />

        <Button
          type="button"
          size="md"
          className="w-full flex items-center justify-center gap-2 mt-auto">
          <Send size={18} />
          {t("submitBtn")}
        </Button>
      </form>
    </div>
  );
}
