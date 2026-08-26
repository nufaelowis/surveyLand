"use client";
import ImgCard from "./ImgCard";
import { Card4Data } from "@/shared/utils/Card4Data";
export default function Card4Content() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {Card4Data.map((card) => (
        <ImgCard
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
