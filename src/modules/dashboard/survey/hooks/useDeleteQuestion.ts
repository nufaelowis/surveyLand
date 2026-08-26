"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import DeleteQuestionBySurveyId from "../api/DeleteQuestionBySurveyId";
import { useQueryClient } from "@tanstack/react-query";

export function useDeleteQuestion() {
  const queryClient = useQueryClient();
  return useApiMutation({
    mutationFn: DeleteQuestionBySurveyId,
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["questions"] });
        queryClient.invalidateQueries({ queryKey: ["survey"] });
      },
    },
  });
}
