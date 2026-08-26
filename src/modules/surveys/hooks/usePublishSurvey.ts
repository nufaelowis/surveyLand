import { useMutation, useQueryClient } from "@tanstack/react-query";
import { publishSurvey } from "../api/survey.api";

export function usePublishSurvey() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => publishSurvey(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["surveys"] });
    },
  });
}
