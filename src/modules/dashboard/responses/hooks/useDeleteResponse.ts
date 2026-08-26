"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useQueryClient } from "@tanstack/react-query";
import { DeleteResponse } from "../api/DeleteResponse";

export function useDeleteResponse() {
  const queryClient = useQueryClient();
  return useApiMutation({
    mutationFn: DeleteResponse,
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["response"] });
        queryClient.invalidateQueries({ queryKey: ["responses"] });
      },
    },
  });
}
