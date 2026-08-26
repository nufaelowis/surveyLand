import SurveyDetails from "@/modules/dashboard/components/organisms/SurveyDetails";
interface PageProps {
  params: Promise<{
    surveyId: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { surveyId } = await params;

  return (
    <>
      <SurveyDetails surveyId={surveyId} />
    </>
  );
}
