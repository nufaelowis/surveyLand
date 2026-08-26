import Fourthfaqsbox from "@/modules/landing/components/Fourthfaqsbox";
import FifthFaqBox from "@/modules/landing/components/molecules/FifthFaqBox";
import Secondfaqsbox1 from "@/modules/landing/components/Secondfaqsbox1";
import PublicTemplate from "@/shared/components/template/PublicTemplate";
import FaqCardOne from "@/modules/landing/components/FaqCardOne";
import FAQHeader from "@/modules/landing/components/Header";
import FAQ3Box from "@/modules/landing/components/FAQ3Box";
import FAQ7Box from "@/modules/landing/components/organisms/FAQ7Box";
import FaqCard9 from "@/modules/landing/components/FaqCard9";
import FaqBox8 from "@/modules/landing/components/FaqBox8";

export default function Page() {
  return (
    <PublicTemplate>
      <FAQHeader />
      <div className="ds-container max-w-3xl mx-auto flex flex-col">
        <FaqCardOne />
        <Secondfaqsbox1 />
        <FAQ3Box />
        <Fourthfaqsbox />
        <FifthFaqBox />
        <FAQ7Box />
        <FaqBox8 />
        <FaqCard9 />
      </div>
    </PublicTemplate>
  );
}
