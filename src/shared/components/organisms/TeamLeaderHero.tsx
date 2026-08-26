"use client";

import { useTranslations } from "next-intl";
import { StaticImageData } from "next/image";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import Images from "@/shared/components/atoms/Images";
import TextHighlight from "@/shared/components/atoms/TextHighlight";

interface TeamLeaderSectionProps {
  namespace: string;
  img: StaticImageData;
}

export default function TeamLeaderSection({
  namespace,
  img,
}: TeamLeaderSectionProps) {
  const t = useTranslations(namespace);

  return (
    <div className="ds-container py-16 flex flex-col gap-16">
      <Title size="lg" variant="dark" center={true}>
        {t.rich("heading", {
          highlight: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
        })}
      </Title>

      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <Title center={true} variant="alt" size="lg" className="p-0 font-bold">
            {t("title")}
          </Title>
          <Text center={false} size="lg" className="leading-relaxed">
            {t("description")}
          </Text>
          <div className="flex justify-center">
            <Button size="md" >{t("ctaBtn")}</Button>
          </div>
        </div>

        <div className="flex-1 w-full">
          <Images
            src={img}
            alt="team"
            width={400}
            height={400}
            className="rounded-xl shadow-md w-full h-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
}
