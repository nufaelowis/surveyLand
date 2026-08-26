"use client";

import { StaticImageData } from "next/image";
import Title from "@/shared/components/atoms/Title";
import TextHighlight from "@/shared/components/atoms/TextHighlight";
import TextLink from "@/shared/components/atoms/TextLink";
import ImgCard from "@/shared/components/molecules/ImgCard";
import { useTranslations } from "next-intl";

interface CardData {
  id: string | number;
  img: StaticImageData;
  alt: string;
  titleKey: string;
  textKey: string;
}

interface Props {
  namespace: string;
  cards: CardData[];
  titleKey?: string;
  pageHeadingKey?: string;
  viewAllHref?: string;
  className?: string;
}

export default function SectionCardGroup({
  namespace,
  cards,
  titleKey = "title",
  pageHeadingKey,
  viewAllHref = "/templates",
  className = "mt-10 mb-8",
}: Props) {
  const t = useTranslations(namespace);

  return (
    <>
      <div className={`ds-container ${className}`}>
        {pageHeadingKey && (
          <Title variant="dark" className="capitalize font-bold text-xl pb-8">
            {t.rich(pageHeadingKey, {
              highlight: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
            })}
          </Title>
        )}

        <div className="flex justify-between items-center">
          <Title variant="dark" className="capitalize font-bold text-lg">
            {t.rich(titleKey, {
              highlight: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
            })}
          </Title>

          <TextLink
            href={viewAllHref}
            variant="black"
            className="relative font-medium after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full">
            {t("text")}
          </TextLink>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-4 ds-container">
        {cards.map((card) => (
          <ImgCard
            key={card.id}
            img={card.img}
            alt={card.alt}
            titleKey={card.titleKey}
            textKey={card.textKey}
          />
        ))}
      </div>
    </>
  );
}
