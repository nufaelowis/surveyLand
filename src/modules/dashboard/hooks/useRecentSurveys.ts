import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getAllSurveys } from "../../surveys/api/survey.api";

export function useRecentSurveys() {
  return useApiQuery({
    queryKey: ["surveys"],
    queryFn: getAllSurveys,
  });
}
