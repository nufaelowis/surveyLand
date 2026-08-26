import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getProfileData } from "../api/getProfileData";

export function useGetProfileData() {
  return useApiQuery({
    queryKey: ["profile"],
    queryFn: getProfileData,
  });
}
