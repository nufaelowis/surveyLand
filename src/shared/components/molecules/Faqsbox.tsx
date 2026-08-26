"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Title from "../atoms/Title";
import Text from "../atoms/Text";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";

export interface Props {
  title: string;
  text: string;
  className?: string;
}

export default function Faqsbox({ title, text, className = "" }: Props) {
  const t = useTranslations();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={cn(
        "ds-bg rounded-2xl px-4 mt-2 shadow-sm transition-all duration-300 hover:shadow-xl cursor-pointer",
        className,
      )}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-4 py-6 text-left">
        <Title
          size="md"
          variant="alt"
          center={false}
          className="normal-case font-bold">
          {t(`${title}`)}
        </Title>
        <ChevronDown
          size={20}
          className={cn(
            "shrink-0 transition-transform duration-300",
            isOpen && "rotate-180",
          )}
        />
      </button>

      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}>
        <div className="overflow-hidden">
          <Text
            size="lg"
            variant="dark"
            center={false}
            className="normal-case pb-6">
            {t(`${text}`)}
          </Text>
        </div>
      </div>
    </div>
  );
}
