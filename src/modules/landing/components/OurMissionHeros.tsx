"use client";
import ReverseHeros from "@/shared/components/organisms/ReverseHero";
import { aboutHeroSection2 } from "@/assets/images/images";
import { useTranslations } from "next-intl";
import TextHighlight from "@/shared/components/atoms/TextHighlight";

export default function OurMissionHeros() {
  const t = useTranslations();
  return (
    <div className="ds-container">
      <ReverseHeros
        title={t.rich("aboutPage.heroSection2.title", {
          highlight: (chunks) => <TextHighlight className="font-normal">{chunks}</TextHighlight>,
        })}
        text={t("aboutPage.heroSection2.text")}
        btn1={t("aboutPage.heroSection2.btn")}
        img={aboutHeroSection2}
      />
    </div>
  );
}
