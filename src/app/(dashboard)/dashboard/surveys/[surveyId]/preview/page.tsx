import SurveyPreview from "@/modules/dashboard/components/organisms/SurveyPreview/SurveyPreview";
interface PageProps {
  params: Promise<{
    surveyId: string;
  }>;
}
export default async function page({ params }: PageProps) {
  const { surveyId } = await params;
  return (
    <div>
      <SurveyPreview surveyId={surveyId} />
    </div>
  );
}
