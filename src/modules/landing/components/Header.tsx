"use client";

import { useTranslations } from "next-intl";
import Heading from "@/shared/components/molecules/Heading";
import TextHighlight from "@/shared/components/atoms/TextHighlight";

export default function FAQHeader() {
  const t = useTranslations("faqsPage.header");

  return (
    <div className="pt-36 lg:pt-34 pb-10 ds-container">
      <Heading
        title={t.rich("title", {
          highlight: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
        })}
        subtitle={t("subtitle")}
      />
    </div>
  );
}
