"use client";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getAllQuestionsBySurveyId } from "../api/getAllQuestionsBySurveyId";
interface Prop{
    surveyId:string;
}
export function useGetQuestionsBySurveyId({surveyId}:Prop) {
  return useApiQuery({
    queryKey: ["questions"],
    queryFn: () => getAllQuestionsBySurveyId({ surveyId }),
    options: { retry: 1 },
  });
}
