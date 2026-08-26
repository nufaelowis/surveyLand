import { cardImages } from "@/assets/images";
import type { StaticImageData } from "next/image";

export interface ImgCardDataItem {
  id: number;
  img: StaticImageData;
  alt: string;
  titleKey: string;
  textKey: string;
}

export const imgCardData: ImgCardDataItem[] = [
  {
    id: 2,
    img: cardImages.card2,
    alt: "card 2",
    titleKey: "homePage.firstSection.imgCards.card2.title",
    textKey: "homePage.firstSection.imgCards.card2.text",
  },
  {
    id: 3,
    img: cardImages.card3,
    alt: "card 3",
    titleKey: "homePage.firstSection.imgCards.card3.title",
    textKey: "homePage.firstSection.imgCards.card3.text",
  },
  {
    id: 4,
    img: cardImages.card4,
    alt: "card 4",
    titleKey: "homePage.firstSection.imgCards.card4.title",
    textKey: "homePage.firstSection.imgCards.card4.text",
  },
  {
    id: 5,
    img: cardImages.card5,
    alt: "card 5",
    titleKey: "homePage.firstSection.imgCards.card5.title",
    textKey: "homePage.firstSection.imgCards.card5.text",
  },
  
];
