"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { UpdateSurvey } from "../api/UpdateSurvey";
import { useQueryClient } from "@tanstack/react-query";

export function useUpdateSurvey() {
  const queryClient = useQueryClient();
  return useApiMutation({
    mutationFn: UpdateSurvey,
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["surveys"] });
      },
    },
  });
}
