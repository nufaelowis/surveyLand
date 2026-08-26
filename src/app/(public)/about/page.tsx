"use client";
import TradingAction from "@/shared/components/organisms/TradingAction";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import { hero1, heroImage } from "@/assets/images/images";
import HeroSections from "@/shared/components/organisms/HeroSections";
import AboutCards from "@/modules/landing/components/AboutCards";
import OurMissionHeros from "@/modules/landing/components/OurMissionHeros";
import LeadershipCards from "@/modules/landing/components/LeadershipCards";
import SectionHow from "@/modules/landing/components/SectionHow";
import { boxesAboutData } from "@/modules/landing/utils/data";
import TeamLeaderSection from "@/shared/components/organisms/TeamLeaderHero";
export default function Page() {
  return (
    <PublicTemplate>
      <HeroSections namespace="aboutPage.heroSection1" img={hero1} />
      <TradingAction />
      <OurMissionHeros />
      <LeadershipCards />
      <AboutCards />
      <SectionHow namespace="aboutPage.BoxesSection" data={boxesAboutData} />
      <TeamLeaderSection namespace="aboutPage.heroSection3" img={heroImage} />
    </PublicTemplate>
  );
}
