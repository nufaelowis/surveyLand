"use client";

import { getAllResponses } from "../api/getResponses";
import { getAllSurveys } from "../../surveys/api/survey.api";
import { useApiQuery } from "@/shared/hooks/useApiQuery";

export function useDashboardStats() {
  const {
    data: responsesData,
    isLoading: responsesLoading,
    isError: responsesError,
  } = useApiQuery({
    queryKey: ["dashboard-responses"],
    queryFn: getAllResponses,
  });

  const {
    data: Surveydata,
    isLoading: SurveyLoading,
    isError: SurveyError,
  } = useApiQuery({
    queryKey: ["surveys"],
    queryFn: getAllSurveys,
  });

  const totalSurveys = Surveydata?.total ?? 0;
  const draftSurveys =
    Surveydata?.data.filter((s) => s.status === "draft").length ?? 0;
  const publishedSurveys =
    Surveydata?.data.filter((s) => s.status === "published").length ?? 0;
  const totalResponses = responsesData?.data.length ?? 0;

  return {
    dashboardStats: {
      totalSurveys,
      draftSurveys,
      publishedSurveys,
      totalResponses,
    },
    isLoading: SurveyLoading || responsesLoading,
    isError: SurveyError || responsesError,
  };
}
