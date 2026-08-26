import React from "react";
import Box from "@/shared/components/molecules/Box";
import { useTranslations } from "next-intl";
import Heading from "@/shared/components/molecules/Heading";
import TextHighlight from "@/shared/components/atoms/TextHighlight";

interface SectionHowItem {
  title: string;
  description: string;
}

interface SectionHowProps {
  namespace: string;
  data: SectionHowItem[];
}

export default function SectionHow({ namespace, data }: SectionHowProps) {
  const t = useTranslations();

  return (
    <div id="how-it-works" className="py-28 ds-container">
      <Heading
        title={t.rich(`${namespace}.heading`, {
          highlight1: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
        })}
        subtitle={t(`${namespace}.text`)}
      />
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-7 mt-15">
        {data.map((obj) => (
          <li key={obj.title}>
            <Box title={t(obj.title)} text={t(obj.description)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
