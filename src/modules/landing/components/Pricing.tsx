import Heading from "@/shared/components/molecules/Heading";
import PricingCard from "@/shared/components/molecules/PricingCard";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/atoms/Button";

export default function Pricing() {
  const t = useTranslations();
  const base = "homePage.fourthSection.pricing.boxes";

  const pricingData = [
    {
      id: 1,
      title: t(`${base}.box1.title1`),
      price: t(`${base}.box1.text1`),
      responses: t(`${base}.box1.subtext1`),
      btnname: t(`${base}.box1.btn1`),
      highlighted: false,
    },
    {
      id: 2,
      title: t(`${base}.box2.title2`),
      price: t(`${base}.box2.text2`),
      responses: t(`${base}.box2.subtext2`),
      btnname: t(`${base}.box2.btn2`),
      highlighted: true,
    },
    {
      id: 3,
      title: t(`${base}.box3.title3`),
      price: t(`${base}.box3.text3`),
      responses: t(`${base}.box3.subtext3`),
      btnname: t(`${base}.box3.btn3`),
      highlighted: false,
    },
  ];

  return (
    <div className="flex flex-col justify-center items-center py-28 ds-container">
      <Heading
        title={t("homePage.fourthSection.pricing.title")}
        subtitle={t("homePage.fourthSection.pricing.subtitle")}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 items-center place-items-center py-10 gap-y-10 gap-x-10">
        {pricingData.map((price) => (
          <PricingCard
            key={price.id}
            title={price.title}
            price={price.price}
            responses={price.responses}
            btnname={price.btnname}
            highlighted={price.highlighted}
          />
        ))}
      </div>

      <Button
        size="md"
        tag="link"
        href="/pricing"
        className="mt-4 transition-transform duration-300 hover:scale-[1.03]">
        {t("homePage.fourthSection.pricing.mainbtn")}
      </Button>
    </div>
  );
}
