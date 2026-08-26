"use client";
import { useState } from "react";
import Button from "@/shared/components/atoms/Button";
import Input from "@/shared/components/atoms/Input";
import { useTranslations } from "next-intl";
import { ChangeEvent } from "react";
export default function TitleEditor() {
  const [isEditMode, setIsEditMode] = useState(false);
  const t = useTranslations();
  const [title, setTitle] = useState(t("dashboard.titleEditor.untitled"));

  function inputHandler(e: ChangeEvent<HTMLInputElement>) {
    setTitle(e.target.value);
  }
  function btnHandler() {
    setIsEditMode((prev) => !prev);
  }

  return (
    <div className="ds-bg py-3.5 px-4.5 rounded-md w-full flex items-center justify-between">
      {isEditMode ? (
        <Input
          type="text"
          value={title}
          className="max-w-md px-3"
          onChange={inputHandler}
        />
      ) : (
        <span>{title}</span>
      )}
      <Button size="md" onClick={btnHandler}>
        {isEditMode
          ? t("dashboard.titleEditor.save")
          : t("dashboard.titleEditor.edit")}
      </Button>
    </div>
  );
}
