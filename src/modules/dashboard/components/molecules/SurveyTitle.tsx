import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import { timeAgo } from "@/shared/utils/TimeAgo";
import { useTranslations } from "next-intl";

interface SurveyTitleProps {
  title: string;
  updatedAt: string;
}
export default function SurveyTitle({ title, updatedAt }: SurveyTitleProps) {
  const t = useTranslations("common.timeAgo");
  return (
    <div className="flex flex-col gap-0.5 min-w-0">
      <Title
        center={false}
        variant="dark"
        size="xs"
        className="truncate font-semibold">
        {title}
      </Title>
      <Text
        size="xs"
        variant="secondary"
        center={false}
        className="font-medium">
        {timeAgo(updatedAt, t)}
      </Text>
    </div>
  );
}
