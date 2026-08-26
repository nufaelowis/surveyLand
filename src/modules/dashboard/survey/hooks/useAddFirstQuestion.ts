"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { CreateQuestionBySurveyId } from "../api/CreateQuestionBySurveyId";
import { useQueryClient } from "@tanstack/react-query";

export function useAddFirstQuestion() {
  const queryClient = useQueryClient();
  return useApiMutation({
    mutationFn: CreateQuestionBySurveyId,
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["questions"] });
      },
    },
  });
}
