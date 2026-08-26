import HeroSection from "@/shared/components/organisms/HeroSection";
import SectionHow from "@/modules/landing/components/SectionHow";
import SectionCardGroup from "@/shared/components/organisms/SectionCardGroup";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import Pricing from "@/modules/landing/components/Pricing";
import { sectionHowData } from "@/modules/landing/utils/data";
import { imgCardData } from "@/shared/utils/imgCardData";
import { secondSectionData } from "@/modules/landing/utils/data";
import { imgCardDataReem } from "@/shared/utils/imgCardData2";
import { Card4Data } from "@/shared/utils/Card4Data";

export default function Page() {
  return (
    <PublicTemplate>
      <HeroSection />
      <SectionHow namespace="homePage.howSection" data={sectionHowData} />

      <SectionCardGroup
        namespace="homePage.firstSection.header"
        pageHeadingKey="title1"
        titleKey="title2"
        cards={imgCardData}
      />

      <SectionCardGroup
        namespace="homePage.secondSection.header"
        cards={secondSectionData}
      />

      <SectionCardGroup
        namespace="homePage.sixthSection.header"
        titleKey="title2"
        cards={imgCardDataReem}
      />

      <SectionCardGroup
        namespace="homePage.fifthSection.header"
        cards={Card4Data}
      />

      <Pricing />
    </PublicTemplate>
  );
}
