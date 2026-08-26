"use client";

import { useTranslations } from "next-intl";
import { StaticImageData } from "next/image";
import Images from "../atoms/Images";
import TextHighlight from "../atoms/TextHighlight";
import { HeroContent } from "../molecules/HeroContent";
import { cn } from "@/lib/cn";

interface HeroSectionsProps {
  namespace: string;
  img: StaticImageData | string;
  className?: string;
}

export default function HeroSections({
  namespace,
  img,
  className,
}: HeroSectionsProps) {
  const t = useTranslations(namespace);

  return (
    <div className="min-h-screen pt-36 lg:pt-34 pb-20 ds-gap-6xl ds-bg">
      <div className="ds-container mt-16 flex flex-col lg:flex-row gap-7 justify-between items-center w-full h-auto">
        <HeroContent
          title={t.rich("title", {
            highlight1: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
            highlight2: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
          })}
          text={t("text")}
          textB1={t("btn1")}
          textB2={t("btn2")}
          className={cn(className)}
        />
        <Images
          src={img}
          alt="Hero"
          width={488}
          height={482}
          className="w-full max-w-70 sm:max-w-87.5 md:max-w-105 lg:max-w-122 h-auto"
        />
      </div>
    </div>
  );
}
