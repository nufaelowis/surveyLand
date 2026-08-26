"use client";
import { ChangeEvent, RefObject } from "react";
import AvatarUpload from "../atoms/AvatarUpload";
import Button from "@/shared/components/atoms/Button";

interface AvatarSectionProps {
  avatar: string | null;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  onRemove: () => void;
  uploadLabel?: string;
  removeLabel?: string;
}

export default function AvatarSection({
  avatar,
  fileInputRef,
  onUpload,
  onRemove,
  uploadLabel = "Upload New Photo",
  removeLabel = "Remove photo",
}: AvatarSectionProps) {
  return (
    <div className="flex items-center gap-6 mb-8">
      <AvatarUpload
        avatar={avatar}
        onClick={() => fileInputRef.current?.click()}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onUpload}
      />

      <div className="flex gap-3 flex-wrap ml-4">
        <Button
          type="button"
          variant="primary"
          size="md"
          center={false}
          className="h-10 px-5"
          onClick={() => fileInputRef.current?.click()}>
          {uploadLabel}
        </Button>

        <Button
          type="button"
          variant="outline1"
          size="md"
          center={false}
          className="h-10 px-5"
          onClick={onRemove}>
          {removeLabel}
        </Button>
      </div>
    </div>
  );
}
