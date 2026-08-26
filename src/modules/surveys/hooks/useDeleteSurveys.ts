import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteSurvey } from "../api/survey.api";

export function useDeleteSurveys() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteSurvey(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["surveys"] });
    },
  });
}
