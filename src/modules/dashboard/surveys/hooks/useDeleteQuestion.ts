"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useQueryClient } from "@tanstack/react-query";
import { DeleteQuestion } from "../api/DeleteQuestion";

export function useDeleteQuestion() {
  const queryClient = useQueryClient();
  return useApiMutation({
    mutationFn: DeleteQuestion,
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["questions"] });
        queryClient.invalidateQueries({ queryKey: ["survey"] });
      },
    },
  });
}
