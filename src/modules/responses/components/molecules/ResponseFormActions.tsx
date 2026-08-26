"use client";

import { useTranslations } from "next-intl";
import Button from "@/shared/components/atoms/Button";
import { PiTelegramLogo } from "@/assets/icons/icons";

interface Props {
  onCancel: () => void;
  onReset: () => void;
  onSave: () => void;
  isPending?: boolean;
}

export default function ResponseFormActions({
  onCancel,
  onReset,
  onSave,
  isPending,
}: Props) {
  const t = useTranslations("updateResponse");

  return (
    <div className="ds-bg rounded-xl flex items-center justify-end gap-3 p-4">
      <Button variant="ghost" size="sm" onClick={onCancel}>
        {t("cancel")}
      </Button>
      <Button variant="outline1" size="sm" onClick={onReset}>
        {t("reset")}
      </Button>
      <Button variant="primary" size="sm" onClick={onSave}>
        {isPending ? (
          t("saving")
        ) : (
          <span className="flex items-center gap-2">
            <PiTelegramLogo className="w-4 h-4" /> {t("saveChanges")}
          </span>
        )}
      </Button>
    </div>
  );
}
