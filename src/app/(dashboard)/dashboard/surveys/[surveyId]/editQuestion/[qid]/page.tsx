import EditQuestionsBody from "@/modules/dashboard/components/organisms/EditQuestionBody";
import SurveyQuestionsHeader from "@/modules/dashboard/surveys/components/molecules/SurveyQuestionsHeader";

interface PageProps {
  params: {
    surveyId: string;
    qid: string;
  };
}

export default async function Page({ params }: PageProps) {
  const { surveyId, qid } = await params;

  return (
    <div className="flex flex-col gap-4">
      <SurveyQuestionsHeader surveyId={surveyId} />
      <EditQuestionsBody surveyId={surveyId} qid={qid} />
    </div>
  );
}
