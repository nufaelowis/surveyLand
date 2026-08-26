import React from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/atoms/Button";
import { Check } from "@/assets/icons/icons";

interface PricingData {
  title: string;
  description: string;
  plan: string;
  yearlyPlan: string;
  monthlyPlan: string;
  feature1: string;
  feature2: string;
  feature3: string;
  feature4: string;
}

interface PricingCardProps {
  isActive: boolean;
  isMonthly: boolean;
  data: PricingData;
}
export default function PricingCard({
  isActive,
  isMonthly,
  data,
}: PricingCardProps) {
  const t = useTranslations();
  return (
    <div
      className={`
    font-inter rounded-2xl 
    p-6 sm:p-8 lg:p-10 
    flex flex-col gap-6 
    transition-all duration-300
    ${
      isActive
        ? "ds-bg-primary text-white lg:-mt-12 scale-105"
        : "ds-text-primary ds-bg"
    }
  `}>
      <h3 className="font-poppins font-medium text-xl sm:text-2xl lg:text-3xl">
        {t(data.title)}
      </h3>
      <p
        className={`font-normal leading-7 tracking-normal ${
          isActive ? "text-white" : "ds-text-secondary"
        }`}>
        {t(data.description)}
      </p>
      <p>
        <span className="font-bold text-3xl sm:text-4xl lg:text-5xl">
          {" "}
          ${isMonthly ? t(data.monthlyPlan) : t(data.yearlyPlan)}
        </span>{" "}
        <span
          className={`font-medium text-lg leading-tight tracking-normal ${isActive ? "text-white" : "ds-text-secondary"}`}>
          {t(data.plan)}
        </span>
      </p>
      <p className="font-medium text-lg leading-tight tracking-normal">
        {t("pricingPage.cardtitle")}
      </p>
      <ul className="flex flex-col gap-4">
        <li
          key={1}
          className="flex gap-2 items-center font-normal text-base leading-tight tracking-normal">
          <span
            className={`flex items-center justify-center rounded-full w-6 h-6 ${isActive ? "bg-white" : "ds-bg-primary"}`}>
            <Check
              size={12}
              className={`${isActive ? "text-black" : "text-white"}`}
            />
          </span>
          {t(data.feature1)}
        </li>
        <li
          key={2}
          className="flex gap-2 items-center font-normal text-base leading-tight tracking-normal">
          <span
            className={`flex items-center justify-center rounded-full w-6 h-6 ${isActive ? "bg-white" : "ds-bg-primary"}`}>
            <Check
              size={12}
              className={`${isActive ? "text-black" : "text-white"}`}
            />
          </span>
          {t(data.feature2)}
        </li>
        <li
          key={3}
          className="flex gap-2 items-center font-normal text-base leading-tight tracking-normal">
          <span
            className={`flex items-center justify-center rounded-full w-6 h-6 ${isActive ? "bg-white" : "ds-bg-primary"}`}>
            <Check
              size={12}
              className={`${isActive ? "text-black" : "text-white"}`}
            />
          </span>
          {t(data.feature3)}
        </li>
        <li
          key={4}
          className="flex gap-2 items-center font-normal text-base leading-tight tracking-normal">
          <span
            className={`flex items-center justify-center rounded-full w-6 h-6 ${isActive ? "bg-white" : "ds-bg-primary"}`}>
            <Check
              size={12}
              className={`${isActive ? "text-black" : "text-white"}`}
            />
          </span>
          {t(data.feature4)}
        </li>
      </ul>
      <Button
        isRounded={true}
        size="xl"
        className={`mt-3 text-md font-bold ${!isActive ? "ds-bg-primary ds-text-white" : "ds-text-secondary ds-bg"}`}>
        {t("pricingPage.cardBtn")}
      </Button>
    </div>
  );
}
