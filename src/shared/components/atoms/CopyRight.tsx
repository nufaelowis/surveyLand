import Text from "./Text";
import { useTranslations } from "next-intl";
export default function CopyRight() {
  const t = useTranslations();
  return (
    <div>
      <Text size="xs" variant="dark">
        {t("homePage.footer.copyright")}
      </Text>
    </div>
  );
}
