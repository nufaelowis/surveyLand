import QuestionForm from "@/modules/dashboard/survey/components/organisms/QuestionForm";

interface PageProps {
  params: {
    surveyId: string;
  };
}

export default async function page({ params }: PageProps) {
  const { surveyId } = await params;
  return (
    <div>
      <QuestionForm surveyId={surveyId} />
    </div>
  );
}
