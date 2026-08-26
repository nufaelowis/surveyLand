import { timeAgoShort } from "@/shared/utils/TimeAgo";
import { Survey } from "../../../surveys/api/survey.api";
import IconBox from "../atoms/IconBox";
import SurveyTitle from "./SurveyTitle";
import Text from "@/shared/components/atoms/Text";
import { TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";

interface ActivityItemProps {
  survey: Survey;
}

export default function ActivityItem({ survey }: ActivityItemProps) {
  const t = useTranslations("common.timeAgo");
  return (
    <div className="flex items-center justify-between w-full py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <IconBox
          icon={TrendingUp}
          bgClass={"ds-bg-icon-activity"}
          iconClass={"ds-text-white"}
        />
        <SurveyTitle title={survey.title} updatedAt={survey.updatedAt} />
      </div>
      <Text
        size="xs"
        variant="secondary"
        center={false}
        className="shrink-0 font-medium mr-3 mb-3"
      >
        {timeAgoShort(survey.updatedAt, t)}
      </Text>
    </div>
  );
}
