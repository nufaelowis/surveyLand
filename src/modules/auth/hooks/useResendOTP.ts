"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { ResendOTP } from "../api/ResendOTP";

export function useResendOTP() {
  return useApiMutation({
    mutationFn: ResendOTP,
  });
}
