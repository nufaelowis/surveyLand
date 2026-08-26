import { useQuery } from "@tanstack/react-query";
import { getAllSurveys, Survey } from "../api/survey.api";

interface UseSurveysReturn {
  surveys: Survey[];
  total: number;
  isLoading: boolean;
  isError: boolean;
}

export function useSurveys(): UseSurveysReturn {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["surveys"],
    queryFn: async () => {
      const result = await getAllSurveys();
      return result;
    },
  });

return {
  surveys: data?.data ?? [],
  total: data?.total ?? 0,
  isLoading,
  isError,
};
}

