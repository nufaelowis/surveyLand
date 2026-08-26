import CardData from "@/shared/components/molecules/CardData";
import { aboutCardsData } from "@/shared/utils/aboutCardsData";

export default function AboutCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-14 ds-container">
      {aboutCardsData.map((card) => (
        <CardData
          key={card.id}
          img={card.img}
          alt={card.alt}
          titleKey={card.titleKey}
          textKey={card.textKey}
        />
      ))}
    </div>
  );
}
