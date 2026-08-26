"use client";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getSurveyExport } from "../api/exportApi";
export function useExportSurvey(surveyId: string) {
  return useApiQuery({
    queryKey: ["survey-export", surveyId],
    queryFn: () => getSurveyExport(surveyId),
  });
}
