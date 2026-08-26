import { StaticImageData } from "next/image";
import {
  sec2imgcard1,
  sec2imgcard2,
  sec2imgcard3,
  sec2imgcard4,
} from "@/assets/images/images";
export interface secondSectionDataItem {
  id: number;
  img: StaticImageData;
  alt: string;
  titleKey: string;
  textKey: string;
}
import {
  leadership1,
  leadership2,
  leadership3,
  leadership4,
} from "@/assets/images/images";
export const sectionHowData = [
  {
    title: "homePage.howSection.title1",
    description: "homePage.howSection.description1",
  },
  {
    title: "homePage.howSection.title2",
    description: "homePage.howSection.description2",
  },
  {
    title: "homePage.howSection.title3",
    description: "homePage.howSection.description3",
  },
];

export const boxesAboutData = [
  {
    title: "aboutPage.BoxesSection.Boxes.box1.title",
    description: "aboutPage.BoxesSection.Boxes.box1.text",
  },
  {
    title: "aboutPage.BoxesSection.Boxes.box2.title",
    description: "aboutPage.BoxesSection.Boxes.box2.text",
  },
  {
    title: "aboutPage.BoxesSection.Boxes.box3.title",
    description: "aboutPage.BoxesSection.Boxes.box3.text",
  },
];

export const dataBoxes = [
  {
    id: 2,
    title: "homepage.boxes.box1.title",
    text: "homepage.boxes.box1.text",
  },
  {
    id: 2,
    title: "homepage.boxes.box2.title",
    text: "homepage.boxes.box2.text",
  },
  {
    id: 3,
    title: "homepage.boxes.box3.title",
    text: "homepage.boxes.box3.text",
  },
];

export const pricingData = [
  {
    id: 1,
    title: "homePage.fourthSection.pricing.boxes.box1.title1",
    text: "homePage.fourthSection.pricing.boxes.box1.text1",
    subtext: "homePage.fourthSection.pricing.boxes.box1.subtext1",
    btn: "homePage.fourthSection.pricing.boxes.box1.btn1",
  },
  {
    id: 2,
    title: "homePage.fourthSection.pricing.boxes.box2.title2",
    text: "homePage.fourthSection.pricing.boxes.box2.text2",
    subtext: "homePage.fourthSection.pricing.boxes.box2.subtext2",
    btn: "homePage.fourthSection.pricing.boxes.box2.btn2",
  },
  {
    id: 3,
    title: "homePage.fourthSection.pricing.boxes.box3.title3",
    text: "homePage.fourthSection.pricing.boxes.box3.text3",
    subtext: "homePage.fourthSection.pricing.boxes.box3.subtext3",
    btn: "homePage.fourthSection.pricing.boxes.box3.btn3",
  },
];

export const AboutData = [
  {
    id: 1,
    title: "aboutPage.heroSection1.title",
    text: "aboutPage.heroSection1.text",
    btn1: "aboutPage.heroSection1.btn1",
    btn2: "aboutPage.heroSection1.btn2",
  },
  {
    id: 3,
    title: "homePage.fourthSection.pricing.boxes.box3.title3",
    text: "homePage.fourthSection.pricing.boxes.box3.text3",
    subtext: "homePage.fourthSection.pricing.boxes.box3.subtext3",
    btn: "homePage.fourthSection.pricing.boxes.box3.btn3",
  },
  {
    id: 4,
    title: "aboutPage.heroSection2.title",
    text: "aboutPage.heroSection2.text",
    btn: "aboutPage.heroSection2.btn",
  },
];
export const secondSectionData: secondSectionDataItem[] = [
  {
    id: 1,
    img: sec2imgcard1,
    alt: "Card 2 Image 1",
    titleKey: "homePage.secondSection.sec2Cards.card1.title",
    textKey: "homePage.secondSection.sec2Cards.card1.text",
  },
  {
    id: 2,
    img: sec2imgcard2,
    alt: "Card 2 Image 2",
    titleKey: "homePage.secondSection.sec2Cards.card2.title",
    textKey: "homePage.secondSection.sec2Cards.card2.text",
  },
  {
    id: 3,
    img: sec2imgcard3,
    alt: "Card 2 Image 3",
    titleKey: "homePage.secondSection.sec2Cards.card3.title",
    textKey: "homePage.secondSection.sec2Cards.card3.text",
  },
  {
    id: 4,
    img: sec2imgcard4,
    alt: "Card 2 Image 4",
    titleKey: "homePage.secondSection.sec2Cards.card4.title",
    textKey: "homePage.secondSection.sec2Cards.card4.text",
  },
];

export const leadershipCardData = [
  {
    id: 1,
    titleKey: "aboutPage.LeadershipCard.cards.card1.title",
    textKey: "aboutPage.LeadershipCard.cards.card1.text",
    img: leadership1,
    alt: "leadership1",
  },
  {
    id: 2,
    titleKey: "aboutPage.LeadershipCard.cards.card2.title",
    textKey: "aboutPage.LeadershipCard.cards.card2.text",
    img: leadership2,
    alt: "leadership2",
  },
  {
    id: 3,
    titleKey: "aboutPage.LeadershipCard.cards.card3.title",
    textKey: "aboutPage.LeadershipCard.cards.card3.text",
    img: leadership3,
    alt: "leadership3",
  },
  {
    id: 4,
    titleKey: "aboutPage.LeadershipCard.cards.card4.title",
    textKey: "aboutPage.LeadershipCard.cards.card4.text",
    img: leadership4,
    alt: "leadership4",
  },
];
export const faq2Data = {
  titleKey: "faqsPage.box2.title",
  descriptionKey: "faqsPage.box2.description",
  formsKey: "faqsPage.box2.forms",
};
