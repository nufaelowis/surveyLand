import  {sec4imgcard1,sec4imgcard2,sec4imgcard3,sec4imgcard4} from "@/assets/images/images";
import type { StaticImageData } from "next/image";

export interface Sec4CardDataItem {
  id: number;
  img: StaticImageData;
  alt: string;
  titleKey: string;
  textKey: string;
}

export const Card4Data :Sec4CardDataItem[]=[
    {
    id: 1,
    img: sec4imgcard1,
    alt: "Section4 Card1",
    titleKey: "homePage.fifthSection.Sec4Cards.card1.title",
    textKey: "homePage.fifthSection.Sec4Cards.card1.text",
  },
    {
    id: 2,
    img: sec4imgcard2,
    alt: "Section4 Card2",
    titleKey: "homePage.fifthSection.Sec4Cards.card2.title",
    textKey: "homePage.fifthSection.Sec4Cards.card2.text",
  },
  {
    id: 3,
    img: sec4imgcard3,
    alt: "Section4 Card3",
    titleKey: "homePage.fifthSection.Sec4Cards.card3.title",
    textKey: "homePage.fifthSection.Sec4Cards.card3.text",
  },
  {
    id: 4,
    img: sec4imgcard4,
    alt: "Section4 Card4",
    titleKey: "homePage.fifthSection.Sec4Cards.card4.title",
    textKey: "homePage.fifthSection.Sec4Cards.card4.text",
  }
]

