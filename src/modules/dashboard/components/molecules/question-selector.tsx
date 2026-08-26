"use client";
import React from "react";
import { useState } from "react";
import Title from "@/shared/components/atoms/Title";
import { useTranslations } from "next-intl";

export default function QuestionSelector() {
  const [value, setValue] = useState("");
  const [type, setType] = useState("comment");
  const t = useTranslations();

  return (
    <div className="ds-bg p-7 rounded-md w-full">
      <div className="flex gap-2 w-full max-w-md items-center min-w-full">
        <Title size="md">{t("dashboard.question.q")}1</Title>

        <div className="flex gap-3 ds-border-gray w-full">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={t("dashboard.question.placeholder")}
            className="flex-1 px-3 py-2 ds-border-gray-right"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="px-3 py-2 me-2"
          >
            <option className="ds-bg" value="msq">
              {t("dashboard.question.multi")}
            </option>
            <option className="ds-bg" value="text">
              {t("dashboard.question.comment")}
            </option>
          </select>
        </div>
      </div>
    </div>
  );
}
