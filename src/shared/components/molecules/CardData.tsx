"use client";

import { useTranslations } from "next-intl";
import { StaticImageData } from "next/image";
import Button from "../atoms/Button";
import CardImg from "../atoms/CardImg";
import CardLabel from "../atoms/CardLabel";
import CardText from "../atoms/CardText";

interface CardDataProps {
  img: StaticImageData;
  alt?: string;
  titleKey: string;
  textKey: string;
}

export default function CardData({
  img,
  alt = "",
  titleKey,
  textKey,
}: CardDataProps) {
  const t = useTranslations();

  return (
    <div className="w-full h-110 ds-bg rounded-xl shadow-md overflow-hidden flex flex-col gap-5 px-4 py-6">
      <div className="h-52 w-full shrink-0 rounded-lg overflow-hidden">
        <CardImg src={img} alt={alt} />
      </div>

      <CardLabel label={t(titleKey)} />
      <CardText text={t(textKey)} />

      <Button variant="primary" size="md">
        {t("aboutPage.CardsSection.btn")}
      </Button>
    </div>
  );
}
