import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { Survey } from "../../api/survey.api";
import StatusBadge from "../atoms/StatusBadge";
import SurveyCardStats from "./SurveyCardStats";

interface Props {
  survey: Survey;
}

export default function SurveyMeta({ survey }: Props) {

  return (
    <div className="flex flex-col gap-2 px-4 pt-3">
      <StatusBadge status={survey.status} className="w-fit" />
      <Title size="sm" variant="dark" className="font-medium truncate">
        {survey.title}
      </Title>
      <Text
        size="sm"
        variant="secondary"
        center={false}
        className="line-clamp-2 font-medium">
        {survey.description}
      </Text>
      <SurveyCardStats
        questionsCount={survey.questions.length}
        deadline={survey.deadline}
        updatedAt={survey.updatedAt}
      />
    </div>
  );
}
