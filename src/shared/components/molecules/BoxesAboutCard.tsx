import Title from "../atoms/Title";
import Text from "../atoms/Text";
import { useTranslations } from "next-intl";
export interface Props {
  title: string;
  text: string;
}
export default function BoxesAboutCard({ title, text }: Props) {
  const t = useTranslations();
  return (
    <div className="flex flex-col gap-4 rounded-xl ds-shadow-md px-4 py-4 lg:px-8 lg:py-10 ds-bg">
      <Title size="md" variant="primary" center={true}>
        {t(`${title}`)}
      </Title>
      <Text size="lg" variant="disabled" center={true}>
        {t(`${text}`)}
      </Text>
    </div>
  );
}
