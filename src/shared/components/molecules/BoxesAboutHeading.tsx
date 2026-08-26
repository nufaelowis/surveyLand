"use client";

import { useTranslations } from "next-intl";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import TextHighlight from "@/shared/components/atoms/TextHighlight";

interface BoxesAboutHeadingProps {
  title: string;
  titlehighlight: string;
  text?: string;
  center?: boolean;
}

export default function BoxesAboutHeading({
  title,
  titlehighlight,
  text,
  center,
}: BoxesAboutHeadingProps) {
  const t = useTranslations();

  return (
    <div className="flex flex-col gap-3">
      <Title size="xl" variant="primary" center={center}>
        {t(title)}
        <TextHighlight className="ms-2">{t(titlehighlight)}</TextHighlight>
      </Title>
      {text && (
        <Text size="lg" variant="secondary" center={center}>
          {t(text)}
        </Text>
      )}
    </div>
  );
}
