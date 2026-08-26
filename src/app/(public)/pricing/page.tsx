import React from "react";
import PricingHeader from "@/modules/landing/components/organisms/PricingHeader";
import PricingSection from "@/modules/landing/components/organisms/PricingSection";
import PublicTemplate from "@/shared/components/template/PublicTemplate";

export default function page() {
  return (
    <PublicTemplate>
      <div className="container mx-auto px-4 my-30">
        <PricingHeader />
        <PricingSection />
      </div>
    </PublicTemplate>
  );
}
