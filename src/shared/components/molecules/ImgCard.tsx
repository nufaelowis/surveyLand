"use client";

import { useTranslations } from "next-intl";
import { StaticImageData } from "next/image";
import Button from "../atoms/Button";
import CardImg from "../atoms/CardImg";
import CardLabel from "../atoms/CardLabel";
import CardText from "../atoms/CardText";

interface ImgCardProps {
  img: StaticImageData;
  alt: string;
  titleKey: string;
  textKey: string;
  href?: string;
}

export default function ImgCard({
  img,
  alt,
  titleKey,
  textKey,
  href = "/about",
}: ImgCardProps) {
  const t = useTranslations();

  return (
    <div className="w-full h-110 ds-bg rounded-xl shadow-md overflow-hidden flex flex-col gap-5 px-4 py-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer">
      <div className="h-52 w-full shrink-0 rounded-lg overflow-hidden">
        <CardImg src={img} alt={alt} />
      </div>
      <CardLabel label={t(titleKey)} />
      <CardText text={t(textKey)} />
      <Button variant="primary" size="md" tag="link" href={href}>
        {t("homePage.firstSection.imgCards.btn")}
      </Button>
    </div>
  );
}
