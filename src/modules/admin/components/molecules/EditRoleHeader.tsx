import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import { useTranslations } from "next-intl";

export default function EditRoleHeader() {
  const t = useTranslations("dashboard.editRole");
  return (
    <div className="my-7">
      <Title size="lg" variant="primary" className="my-5 font-medium">
        {t("title")}
      </Title>
      <Text size="md" className="my-2 font-medium">
        {t("description")}
      </Text>
    </div>
  );
}
