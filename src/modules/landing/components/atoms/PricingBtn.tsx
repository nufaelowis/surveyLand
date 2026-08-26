import React, { Dispatch, SetStateAction } from "react";
type PricingBtnProps = {
  children: React.ReactNode;
  isActive: boolean;
  type: "month" | "year";
  setIsMonthly: Dispatch<SetStateAction<boolean>>;
};

export default function PricingBtn({
  children,
  isActive,
  type,
  setIsMonthly,
}: PricingBtnProps) {
  function clickHandler() {
    if (type === "month") {
      setIsMonthly(true);
    } else {
      setIsMonthly(false);
    }
  }
  return (
    <button
      className={`
  cursor-pointer rounded-full transition-all duration-200
  px-4 sm:px-6 lg:px-8 
  py-2 text-sm sm:text-base
  ${
    isActive
      ? "ds-bg-primary ds-text-white shadow-md"
      : "ds-text-secondary ds-bg hover:opacity-80"
  }
`}
      onClick={clickHandler}>
      {children}
    </button>
  );
}
