import { useQuery } from "@tanstack/react-query";
import { getResponseById } from "../api/response.api";

export function useGetResponseById(responseId: string) {
  return useQuery({
    queryKey: ["response", responseId],
    queryFn: () => getResponseById(responseId),
  });
}
