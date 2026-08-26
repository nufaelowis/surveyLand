import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getProfile } from "../api/getProfile";

export function useGetProfile() {
  return useApiQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
    options: {
      staleTime: 1000 * 60 * 5,
    },
  });
}
