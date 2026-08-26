import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { updateProfile } from "../api/updateProfile";

export function useUpdateProfile() {
  return useApiMutation({
    mutationFn: updateProfile,
  });
}
