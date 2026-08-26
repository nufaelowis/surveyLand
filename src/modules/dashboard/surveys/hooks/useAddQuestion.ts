"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useQueryClient } from "@tanstack/react-query";
import { AddQuestion } from "../api/AddQuestion";

export function useAddQuestion() {
  const queryClient = useQueryClient();
  return useApiMutation({
    mutationFn: AddQuestion,
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["questions"] });
        queryClient.invalidateQueries({ queryKey: ["survey"] });
      },
    },
  });
}
