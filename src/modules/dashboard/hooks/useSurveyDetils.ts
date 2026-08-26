import { useApiQuery } from "@/shared/hooks/useApiQuery";

import {
  getSurveyById,
  SurveyDetailsResponse,
} from "../api/survey-details.api";

interface UseSurveyDetailsReturn {
  survey: SurveyDetailsResponse | null;
  isLoading: boolean;
  isError: boolean;
}

export function useSurveyDetails(id: string): UseSurveyDetailsReturn {
  const { data, isLoading, isError } = useApiQuery({
    queryKey: ["survey-details", id],
    queryFn: () => getSurveyById(id),
  });
  return {
    survey: data ?? null,
    isLoading,
    isError,
  };
}
