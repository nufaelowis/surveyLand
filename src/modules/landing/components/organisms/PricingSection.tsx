"use client";
import React, { useState } from "react";
import PricingBtn from "../atoms/PricingBtn";
import { useTranslations } from "next-intl";
import PricingCard from "@/modules/landing/components/molecules/PricingCard";

export default function PricingSection() {
  const t = useTranslations();
  const [isMonthly, setIsMonthly] = useState(true);
  
  const pricingData = [
    {
      title: "pricingPage.card1.title",
      description: "pricingPage.card1.description",
      plan: "pricingPage.card1.plan",
      feature1: "pricingPage.card1.feature1",
      feature2: "pricingPage.card1.feature2",
      feature3: "pricingPage.card1.feature3",
      feature4: "pricingPage.card1.feature4",
      yearlyPlan: "pricingPage.card1.yearlyPlan",
      monthlyPlan: "pricingPage.card1.monthlyPlan",
      isActive: false,
    },
    {
      title: "pricingPage.card2.title",
      description: "pricingPage.card2.description",
      plan: "pricingPage.card2.plan",
      feature1: "pricingPage.card2.feature1",
      feature2: "pricingPage.card2.feature2",
      feature3: "pricingPage.card2.feature3",
      feature4: "pricingPage.card2.feature4",
      yearlyPlan: "pricingPage.card2.yearlyPlan",
      monthlyPlan: "pricingPage.card2.monthlyPlan",
      isActive: true,
    },
    {
      title: "pricingPage.card3.title",
      description: "pricingPage.card3.description",
      plan: "pricingPage.card3.plan",
      feature1: "pricingPage.card3.feature1",
      feature2: "pricingPage.card3.feature2",
      feature3: "pricingPage.card3.feature3",
      feature4: "pricingPage.card3.feature4",
      yearlyPlan: "pricingPage.card3.yearlyPlan",
      monthlyPlan: "pricingPage.card3.monthlyPlan",
      isActive: false,
    },
  ];

  return (
    <div>
      <div className="mx-auto text-center mt-11 mb-28 ds-bg rounded-full w-fit">
        <PricingBtn
          isActive={isMonthly}
          type="month"
          setIsMonthly={setIsMonthly}>
          {t("pricingPage.btn1")}
        </PricingBtn>
        <PricingBtn
          isActive={!isMonthly}
          type="year"
          setIsMonthly={setIsMonthly}>
          {t("pricingPage.btn2")}
        </PricingBtn>
      </div>
      <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
        {pricingData.map((card, index) => (
          <div key={index} className="w-full max-w-sm mx-auto">
            <PricingCard
              data={card}
              isMonthly={isMonthly}
              isActive={card.isActive}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
