"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useQueryClient } from "@tanstack/react-query";
import { createResponseUsePublicLink } from "../api/createResponseUsePublicLink";

export function useCreateResponseUsePublicLink() {
  const queryClient = useQueryClient();
  return useApiMutation({
    mutationFn: createResponseUsePublicLink,
    options: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["responses"] });
      },
    },
  });
}
