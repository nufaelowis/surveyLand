import { useTranslations } from "next-intl";
import FormType from "@/shared/components/molecules/FormType";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
export interface Props {
  title: string;
  text: string;
  className?: string;
}
export default function Secondfaqsbox({ title, text, className = "" }: Props) {
  const t = useTranslations();
  return (
    <div
      className={`flex flex-col gap-6 rounded-2xl px-4 py-6 ds-shadow-md mt-2 ${className} `}
    >
      <Title
        size="md"
        variant="alt"
        center={false}
        className="normal-case font-bold"
      >
        {t(`${title}`)}
      </Title>
      <Text size="lg" variant="dark" center={false} className="normal-case">
        {t(`${text}`)}
      </Text>
      <FormType />
    </div>
  );
}
