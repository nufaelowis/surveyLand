"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import NewPassword from "../api/NewPassword";
import { useQueryClient } from "@tanstack/react-query";

export default function useNewPassword() {
  const queryClient = useQueryClient();
  return useApiMutation({
    mutationFn: NewPassword,
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["users"] });
      },
    },
  });
}
