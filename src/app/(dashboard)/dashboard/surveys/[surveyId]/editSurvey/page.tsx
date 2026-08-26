import EditSurveyForm from "@/modules/surveys/components/organisms/EditSurveyForm";

interface PageProps {
  params: {
    surveyId: string;
  };
}
export default async function page({ params }: PageProps) {
  const { surveyId } = await params;
  return (
    <div>
      <EditSurveyForm surveyId={surveyId} />
    </div>
  );
}
