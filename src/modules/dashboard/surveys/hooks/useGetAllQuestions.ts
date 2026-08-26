"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { GetAllQuestions } from "../api/GetAllQuestions";

interface Prop {
  surveyId: string | undefined;
}
export function useGetAllQuestions({ surveyId }: Prop) {
  return useApiQuery({
    queryKey: ["questions", surveyId],
    queryFn: () => GetAllQuestions({ surveyId }),
    options: { retry: 1, enabled: !!surveyId },
  });
}
