"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import {
  updateQuestion,
  UpdateQuestionPayload,
  UpdateQuestionResponse,
} from "../api/updateQuestion";
import { useQueryClient } from "@tanstack/react-query";

interface UpdateQuestionMutationPayload {
  surveyId: string;
  qid: string;
  payload: UpdateQuestionPayload;
}

export function useUpdateQuestion() {
  const queryClient = useQueryClient();
  return useApiMutation<UpdateQuestionMutationPayload, UpdateQuestionResponse>({
    mutationFn: ({ surveyId, qid, payload }) =>
      updateQuestion(surveyId, qid, payload),

    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["questions"] });
        queryClient.invalidateQueries({ queryKey: ["survey"] });
      },
    },
  });
}
