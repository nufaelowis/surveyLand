"use client";

import { useTranslations } from "next-intl";
import ImgCard from "@/shared/components/molecules/ImgCard"; // adjust path to match yours
import {
  education1,
  education2,
  education3,
  img1,
  img2,
  img3,
  img4,
  sec2imgcard1,
  sec2imgcard2,
  sec2imgcard3,
  sec2imgcard4,
  sec4imgcard1,
  sec4imgcard2,
  sec4imgcard3,
  sec4imgcard4,
} from "@/assets/images/images";
import TextHighlight from "@/shared/components/atoms/TextHighlight";

const templates = [
  {
    id: "cf-2",
    img: img1,
    alt: "Brand Awareness Survey",
    titleKey: "homePage.firstSection.imgCards.card2.title",
    textKey: "homePage.firstSection.imgCards.card2.text",
  },
  {
    id: "cf-3",
    img: img2,
    alt: "Product Pricing Survey",
    titleKey: "homePage.firstSection.imgCards.card3.title",
    textKey: "homePage.firstSection.imgCards.card3.text",
  },
  {
    id: "cf-4",
    img: img3,
    alt: "Consumer Preferences Survey",
    titleKey: "homePage.firstSection.imgCards.card4.title",
    textKey: "homePage.firstSection.imgCards.card4.text",
  },
  {
    id: "cf-5",
    img: img4,
    alt: "Competitor Analysis Survey",
    titleKey: "homePage.firstSection.imgCards.card5.title",
    textKey: "homePage.firstSection.imgCards.card5.text",
  },

  // Market Research — homePage.secondSection.sec2Cards
  {
    id: "mr-1",
    img: sec2imgcard1,
    alt: "Brand Awareness Survey",
    titleKey: "homePage.secondSection.sec2Cards.card1.title",
    textKey: "homePage.secondSection.sec2Cards.card1.text",
  },
  {
    id: "mr-2",
    img: sec2imgcard2,
    alt: "Product Pricing Survey",
    titleKey: "homePage.secondSection.sec2Cards.card2.title",
    textKey: "homePage.secondSection.sec2Cards.card2.text",
  },
  {
    id: "mr-3",
    img: sec2imgcard3,
    alt: "Consumer Preferences Survey",
    titleKey: "homePage.secondSection.sec2Cards.card3.title",
    textKey: "homePage.secondSection.sec2Cards.card3.text",
  },
  {
    id: "mr-4",
    img: sec2imgcard4,
    alt: "Competitor Analysis Survey",
    titleKey: "homePage.secondSection.sec2Cards.card4.title",
    textKey: "homePage.secondSection.sec2Cards.card4.text",
  },

  // Education & Training — homePage.sixthSection.imgCards (card6-8)
  {
    id: "ed-6",
    img: education1,
    alt: "Course Evaluation Survey",
    titleKey: "homePage.sixthSection.imgCards.card6.title",
    textKey: "homePage.sixthSection.imgCards.card6.text",
  },
  {
    id: "ed-7",
    img: education2,
    alt: "Learning Outcomes Survey",
    titleKey: "homePage.sixthSection.imgCards.card7.title",
    textKey: "homePage.sixthSection.imgCards.card7.text",
  },
  {
    id: "ed-8",
    img: education3,
    alt: "Student Satisfaction Survey",
    titleKey: "homePage.sixthSection.imgCards.card8.title",
    textKey: "homePage.sixthSection.imgCards.card8.text",
  },

  // Event Feedback — homePage.fifthSection.Sec4Cards
  {
    id: "ef-1",
    img: sec4imgcard1,
    alt: "Post-Event Satisfaction Survey",
    titleKey: "homePage.fifthSection.Sec4Cards.card1.title",
    textKey: "homePage.fifthSection.Sec4Cards.card1.text",
  },
  {
    id: "ef-2",
    img: sec4imgcard2,
    alt: "Speaker Feedback Survey",
    titleKey: "homePage.fifthSection.Sec4Cards.card2.title",
    textKey: "homePage.fifthSection.Sec4Cards.card2.text",
  },
  {
    id: "ef-3",
    img: sec4imgcard3,
    alt: "Venue Feedback Survey",
    titleKey: "homePage.fifthSection.Sec4Cards.card3.title",
    textKey: "homePage.fifthSection.Sec4Cards.card3.text",
  },
  {
    id: "ef-4",
    img: sec4imgcard4,
    alt: "Virtual Event Survey",
    titleKey: "homePage.fifthSection.Sec4Cards.card4.title",
    textKey: "homePage.fifthSection.Sec4Cards.card4.text",
  },
];

export default function TemplatesPage() {
  const t = useTranslations();

  return (
    <div className="ds-container py-5 pt-16">
      <h1 className="text-3xl md:text-4xl font-bold ds-text-primary mb-3">
        {t.rich("templatesPage.header.title", {
          highlight: (chunks) => <TextHighlight>{chunks}</TextHighlight>,
        })}
      </h1>
      <p className="ds-text-secondary text-base md:text-lg mt-2">
        {t("templatesPage.header.subtitle")}
      </p>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {templates.map((template) => (
          <li key={template.id}>
            <ImgCard
              img={template.img}
              alt={template.alt}
              titleKey={template.titleKey}
              textKey={template.textKey}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
