import Icon from "@/shared/components/atoms/Icon";
import Text from "@/shared/components/atoms/Text";
import { Info } from "@/assets/icons/icons";
import { useTranslations } from "next-intl";
interface Props {
  value?: string;
}
export default function InfoBox({
  value = "info",
}: Props) {
  const t=useTranslations("dashboard.export");
  return (
    <div className="ds-bg-primary-250 py-5 px-5 rounded-md flex gap-3">
      <Icon IconComponent={Info} color="alt" />
      <Text>{t(`${value}`)}</Text>
    </div>
  );
}
