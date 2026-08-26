"use client";

import { useTranslations } from "next-intl";
import Heading from "@/shared/components/molecules/Heading";
import TextHighlight from "@/shared/components/atoms/TextHighlight";
import Button from "@/shared/components/atoms/Button";

export default function ContactHeader() {
  const t = useTranslations("contactPage.header");

  return (
    <div className="pt-36 lg:pt-34 pb-10 ds-container flex flex-col items-center ">
      <Heading
        title={t.rich("title", {
          highlight: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
        })}
        subtitle={t("subtitle")}
      />
      <Button size="md">{t("btn")}</Button>
    </div>
  );
}
