import Card from "../../atoms/SurveyPreview/Card";
import Title from "@/shared/components/atoms/Title";
import OverviewItem from "../../molecules/SurveyPreview/OverviewItem";
import { useTranslations } from "next-intl";

interface Props {
  totalQuestions: number;
  LastUpdated: number | string;
  requiredQuestions: number;
  mcqQuestions: number;
  textAreaQuestions: number;
}

export default function SurveyOverview({
  totalQuestions,
  requiredQuestions,
  LastUpdated,
  mcqQuestions,
  textAreaQuestions,
}: Props) {
  const t=useTranslations("dashboard.surveyPreview");
  return (
    <Card className="w-full lg:w-75 p-5 ds-bg">
      <Title size="sm">{t("surveyOverview")}</Title>

      <div className="mt-5 space-y-5">
        <OverviewItem title={t("total")} value={totalQuestions} />
        <OverviewItem title={t("requiredQuestions")} value={requiredQuestions} />
        <OverviewItem title={t("textArea")} value={textAreaQuestions} />
        <OverviewItem title={t("mcq")} value={mcqQuestions} />
        <OverviewItem title={t("lastUpdated")} value={LastUpdated} />
      </div>
    </Card>
  );
}
