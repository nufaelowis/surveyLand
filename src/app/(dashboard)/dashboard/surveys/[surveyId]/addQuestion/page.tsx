import SurveyQuestionsHeader from "@/modules/dashboard/surveys/components/molecules/SurveyQuestionsHeader";
import QuestionsBody from "@/modules/dashboard/surveys/components/organisms/QuestionsBody";

interface PageProps {
  params: {
    surveyId: string;
  };
}
export default async function page({ params }: PageProps) {
  const { surveyId } = await params;
  return (
    <div className="flex flex-col gap-4">
      <SurveyQuestionsHeader surveyId={surveyId} />
      <QuestionsBody surveyId={surveyId} />
    </div>
  );
}
