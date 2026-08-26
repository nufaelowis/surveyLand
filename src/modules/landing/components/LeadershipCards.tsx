import BoxesAboutHeading from "@/shared/components/molecules/BoxesAboutHeading";
import CardData from "@/shared/components/molecules/CardData";
import CardTitle from "@/shared/components/molecules/CardTitle";
import { leadershipCardData } from "../utils/data";

export default function LeadershipCards() {
  return (
    <div className="ds-container">
      <div className="mt-16">
        <BoxesAboutHeading
          title="aboutPage.LeadershipCard.title"
          titlehighlight="aboutPage.LeadershipCard.texthighlight"
          center={true}
        />
      </div>

      <div className="mt-18">
        <CardTitle namespace="aboutPage.LeadershipCard.box" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
        {leadershipCardData.map((leader) => (
          <CardData
            key={leader.id}
            titleKey={leader.titleKey}
            textKey={leader.textKey}
            img={leader.img}
            alt={leader.alt}
          />
        ))}
      </div>
    </div>
  );
}
