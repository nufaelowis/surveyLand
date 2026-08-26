"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { createSurvey } from "../api/creatSurvey";

export function useCreateSurvey() {
  return useApiMutation({
    mutationFn: createSurvey,
  });
}
