"use client";

import TextHighlight from "../atoms/TextHighlight";
import Title from "../atoms/Title";
import { useTranslations } from "next-intl";
import TextLink from "../atoms/TextLink";

interface CardTitleProps {
  namespace: string;
}

export default function CardTitle({ namespace }: CardTitleProps) {
  const t = useTranslations(namespace);

  return (
    <div className="w-full flex justify-between mb-5 mt-7">
      <Title variant="dark" className="capitalize font-bold text-lg">
        {t.rich("title", {
          highlight: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
        })}
      </Title>
      <TextLink
        href="/templates"
        variant="black"
        className="relative font-medium after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full">
        {t("text")}
      </TextLink>
    </div>
  );
}
