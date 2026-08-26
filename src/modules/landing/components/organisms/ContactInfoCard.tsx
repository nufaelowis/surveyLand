"use client";

import { useTranslations } from "next-intl";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Images from "@/shared/components/atoms/Images";
import { airplane } from "@/assets/images/images";

export default function ContactInfoCard() {
  const t = useTranslations("contactPage.info");

  const items = [
    { icon: Mail, label: t("email.label"), value: t("email.value") },
    { icon: Phone, label: t("phone.label"), value: t("phone.value") },
    { icon: MapPin, label: t("location.label"), value: t("location.value") },
  ];

  return (
    <div className="ds-bg-teal-sheer border border-white ds-rounded-2xl p-6 flex flex-col gap-6 h-full relative overflow-hidden">
      <Title size="md" variant="dark" center={false} className="p-0 font-bold">
        {t("heading")}
      </Title>

      <div className="flex flex-col gap-5 relative z-10">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-4">
            <div className="ds-bg rounded-full p-3 flex items-center justify-center shrink-0">
              <item.icon size={20} className="ds-text-alt" />
            </div>
            <div className="flex flex-col">
              <Text size="sm" variant="dark" className="font-semibold p-0">
                {item.label}
              </Text>
              <Text size="sm" variant="secondary" className="p-0">
                {item.value}
              </Text>
            </div>
          </div>
        ))}

        <div className="flex items-center gap-4">
          <div className="ds-bg rounded-full p-3 flex items-center justify-center shrink-0">
            <Clock size={20} className="ds-text-alt" />
          </div>
          <div className="flex flex-col">
            <Text size="sm" variant="dark" className="font-semibold p-0">
              {t("hours.label")}
            </Text>
            <Text size="sm" variant="secondary" className="p-0">
              {t("hours.value1")}
            </Text>
            <Text size="sm" variant="secondary" className="p-0">
              {t("hours.value2")}
            </Text>
          </div>
        </div>
      </div>

      <Images
        src={airplane}
        alt=""
        aria-hidden="true"
        className="absolute bottom-0 end-0 w-[320px] h-auto pointer-events-none"
      />
    </div>
  );
}
