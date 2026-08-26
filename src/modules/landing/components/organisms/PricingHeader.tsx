"use client";

import { useTranslations } from "next-intl";
import Heading from "@/shared/components/molecules/Heading";
import TextHighlight from "@/shared/components/atoms/TextHighlight";

export default function PricingHeader() {
  const t = useTranslations();

  return (
    <Heading
      title={t.rich("pricingPage.heading", {
        highlight: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
      })}
      subtitle={t("pricingPage.text")}
    />
  );
}
