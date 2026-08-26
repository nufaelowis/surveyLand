"use client";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { GetSurveyById } from "../api/GetSurveyById";

interface Prop {
  surveyId: string;
}
export function useGetSurveyById({ surveyId }: Prop) {
  return useApiQuery({
    queryKey: ["survey", surveyId],
    queryFn: () => GetSurveyById({ surveyId }),
    options: {
      retry: 1,
      enabled: !!surveyId, 
    },
  });
}
