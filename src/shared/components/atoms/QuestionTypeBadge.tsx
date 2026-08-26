"use client";

import { cn } from "@/lib/cn";
import { useTranslations } from "next-intl";

interface Props {
  type: "mcq" | "textarea";
}

export default function QuestionTypeBadge({ type }: Props) {
  const t = useTranslations("dashboard.getSurvey");
  const isMcq = type === "mcq";

  return (
    <span
      className={cn(
        "shrink-0 text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap",
        isMcq
          ? "ds-bg-primary-900 ds-text-alt"
          : "ds-bg-form ds-text-secondary",
      )}>
      {isMcq ? t("mcq") : t("textarea")}
    </span>
  );
}
