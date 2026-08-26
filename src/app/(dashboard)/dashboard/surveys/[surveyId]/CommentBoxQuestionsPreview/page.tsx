import AllCommentBoxQuestionsOfSurvey from "@/modules/dashboard/surveys/components/molecules/AllCommentBoxQuestionsOfSurvey";
import QuestionHeader from "@/modules/dashboard/surveys/components/molecules/QuestionHeader";

interface PageProps {
  params: {
    surveyId: string;
  };
}
export default async function page({
  params,
}: PageProps) {
  const { surveyId } = await params;
  return (
    <div className="flex flex-col gap-10">
      <QuestionHeader title="dashboard.CommentQuestionsPreview.preview" />
      <AllCommentBoxQuestionsOfSurvey surveyId={surveyId} />
    </div>
  );
}
