import Title from "../../atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";
import Anchor from "../../atoms/Anchor";

interface FAQcardWithLinkProps {
  titleKey: string;
  descriptionKey: string;
  linkHrefKey: string;
  linkLabelKey: string;
  className?: string;
}

export default function FAQcardWithLink({
  titleKey,
  descriptionKey,
  linkHrefKey,
  linkLabelKey,
  className,
}: FAQcardWithLinkProps) {
  const t = useTranslations();

  return (
    <div
      className={`flex flex-col gap-6 rounded-2xl px-4 py-6 ds-shadow-md mt-4 mb-4 ${className}`}>
      <Title
        size="md"
        variant="alt"
        center={false}
        className="normal-case font-bold">
        {t(titleKey)}
      </Title>
      <Text size="lg" variant="dark" center={false} className="normal-case">
        {t(descriptionKey)}{" "}
        <Anchor href={t(linkHrefKey)} label={t(linkLabelKey)} />
      </Text>
    </div>
  );
}
