"use client";
import SmallBox from "../molecules/SmallBox";
import { useTranslations } from "next-intl";
import { TradingActionData } from "@/shared/utils/data";
import Title from "../atoms/Title";
import TextHighlight from "../atoms/TextHighlight";

export default function TradingAction() {
  const t = useTranslations();

  return (
    <section className="py-12 md:py-20 ds-container flex flex-col gap-10">
      <Title
        size="md"
        variant="dark"
        center={false}
        className="text-start p-2 ">
        {t.rich("aboutPage.secondSection.titleSection", {
          highlight1: (chunks) => <TextHighlight className="font-normal">{chunks}</TextHighlight>,
        })}
      </Title>

      <div className="w-full flex justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 lg:gap-16 xl:gap-24">
          {TradingActionData.map((item) => (
            <SmallBox
              key={item.id}
              value={t(item.valueKey)}
              label={t(item.labelKey)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
