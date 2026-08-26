"use client";

import { useRef, useState } from "react";
import Button from "@/shared/components/atoms/Button";
import Image from "next/image";
import addCoverIcon from "@/assets/icons/add-cover.svg";
import { useTranslations } from "next-intl";

export default function AddCoverBtn() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | undefined>(undefined);
  const t = useTranslations();

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) return;

    setFile(selectedFile);
  };
  return (
    <>
      <div className="flex gap-2 items-center">
        <Button
          className="flex gap-3 ds-border-md ds-bg"
          variant="ghost"
          onClick={handleButtonClick}>
          <Image src={addCoverIcon} alt="image icon" />{" "}
          <span>{t("dashboard.addCoverBtn")}</span>
        </Button>
        {file ? <span>{file.name}</span> : ""}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </>
  );
}
