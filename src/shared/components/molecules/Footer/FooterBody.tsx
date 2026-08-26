import Text from "../../atoms/Text";
import { useTranslations } from "next-intl";
import Title from "../../atoms/Title";
import { FaXTwitter, FaLinkedinIn } from "@/assets/icons/icons";
export default function FooterBody() {
  const t = useTranslations();
  const titles = ["Home", "Templates", "Pricing", "Integrations"];
  const services = ["Help", "Service", "Privacy", "Refund", "FAQs"];

  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-10">
      <div className="w-25 h-33.5 flex flex-col gap-2.5 p-2.5">
        {titles.map((item, i) => (
          <Text key={i} size="sm" variant="dark" center={false}>
            {t(`homePage.footer.footerbody.${item}`)}
          </Text>
        ))}
      </div>
      <div className="w-33 h-41.5 flex flex-col gap-2.5 p-2">
        {services.map((item, i) => (
          <Text key={i} size="sm" variant="dark" center={false}>
            {t(`homePage.footer.footerbody.${item}`)}
          </Text>
        ))}
      </div>
      <div className="w-44 h-16.5 flex flex-col gap-2.5 p-2.5">
        <Title size="xs" variant="dark" className="p-0 normal-case font-bold">
          {t("homePage.footer.footerbody.email")}
        </Title>
        <Text
          size="sm"
          variant="dark"
          center={false}
          className="p-0 normal-case font-regular"
        >
          Support@example.com
        </Text>
      </div>
      <div className="w-19 h-15 flex flex-col gap-2.5 p-2.5">
        <Title
          size="xs"
          variant="dark"
          className="p-0 normal-case font-semibold"
        >
          {t("homePage.footer.footerbody.follow")}
        </Title>
        <div className="w-12 h-3 flex flex-row gap-6">
          <FaXTwitter />
          <FaLinkedinIn />
        </div>
      </div>
    </div>
  );
}
