"use client";

import { useRouter } from "next/navigation";
import { useSurveys } from "../../hooks/useSurvey";
import { useDeleteSurveys } from "../../hooks/useDeleteSurveys";
import { usePublishSurvey } from "../../hooks/usePublishSurvey";
import SurveyCardSkeleton from "../molecules/SurveyCardSkeleton";
import SurveyCard from "./SurveyCard";
import Text from "@/shared/components/atoms/Text";
import { useAlerts } from "@/shared/hooks/useAlert";

export default function SurveyList() {
  const { surveys, isLoading, isError } = useSurveys();
  const router = useRouter();
  const { mutate: deleteSurvey } = useDeleteSurveys();
  const { mutate: publishSurvey } = usePublishSurvey();
  const { successAlert, errorAlert, confirmAlert } = useAlerts();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <SurveyCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <Text center={true} variant="secondary" size="sm" className="py-10">
        Something went wrong. Please try again.
      </Text>
    );
  }

  if (surveys.length === 0) return null;

  const handleDelete = async (surveyId: string) => {
    const confirmed = await confirmAlert();
    if (!confirmed) return;

    deleteSurvey(surveyId, {
      onSuccess: () => successAlert(),
      onError: () => errorAlert(),
    });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {surveys.map((survey) => (
        <SurveyCard
          key={survey.id}
          survey={survey}
          onPreview={() =>
            router.push(`/dashboard/surveys/${survey.id}/preview`)
          }
          onEdit={() =>
            router.push(`/dashboard/surveys/${survey.id}/editSurvey`)
          }
          onDetails={() => router.push(`/dashboard/surveys/${survey.id}`)}
          onPublish={() => publishSurvey(survey.id)}
          onCopyLink={() => {
            if (survey.link) {
              navigator.clipboard.writeText(survey.link);
            }
          }}
          onDelete={() => handleDelete(survey.id)}
        />
      ))}
    </div>
  );
}
