"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { CreatePublishLink } from "../api/CreatePublishLink";

export function useCreatePublishLink() {
  return useApiMutation({
    mutationFn: CreatePublishLink,
  });
}
