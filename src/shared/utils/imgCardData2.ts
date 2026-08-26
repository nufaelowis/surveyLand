import { cardImages } from "@/assets/images";
import type { StaticImageData } from "next/image";

export interface ImgCardDataItem {
  id: number;
  img: StaticImageData;
  alt: string;
  titleKey: string;
  textKey: string;
}

export const imgCardDataReem: ImgCardDataItem[] = [
  {
    id: 5,
    img: cardImages.card5,
    alt: "card 5",
    titleKey: "homePage.firstSection.imgCards.card5.title",
    textKey: "homePage.firstSection.imgCards.card5.text",
  },
  {
    id: 6,
    img: cardImages.card6,
    alt: "card 6",
    titleKey: "homePage.firstSection.imgCards.card6.title",
    textKey: "homePage.firstSection.imgCards.card6.text",
  },
  {
    id: 7,
    img: cardImages.card7,
    alt: "card 7",
    titleKey: "homePage.firstSection.imgCards.card7.title",
    textKey: "homePage.firstSection.imgCards.card7.text",
  },
  {
    id: 8,
    img: cardImages.card8,
    alt: "card 8",
    titleKey: "homePage.firstSection.imgCards.card8.title",
    textKey: "homePage.firstSection.imgCards.card8.text",
  },
];