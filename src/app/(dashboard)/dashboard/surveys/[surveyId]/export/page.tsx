import React from "react";
import ExportOverview from "@/modules/surveys/components/organisms/ExportOverview";

interface PageProps {
  params: Promise<{
    surveyId: string;
  }>;
}

export default async function page({ params }: PageProps) {
  const { surveyId } = await params;
  return (
    <>
      <ExportOverview surveyId={surveyId} />
    </>
  );
}
