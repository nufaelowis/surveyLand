"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useQueryClient } from "@tanstack/react-query";
import { UpdateResponse } from "../api/UpdateResponse";

export function useUpdateResponse() {
  const queryClient = useQueryClient();
  return useApiMutation({
    mutationFn: UpdateResponse,
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["response"] });
      },
    },
  });
}
