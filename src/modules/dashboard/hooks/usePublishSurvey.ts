"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { publishSurvey } from "../api/publishSurvey.api";

export function usePublishSurvey() {
  const queryClient = useQueryClient();

  return useApiMutation({
    mutationFn: publishSurvey,
    options: {
        
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["surveys"],
        });

        queryClient.invalidateQueries({
          queryKey: ["survey-details"],
        });
      },
    },
  });
}
