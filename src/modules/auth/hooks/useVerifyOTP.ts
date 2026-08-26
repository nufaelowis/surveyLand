"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import VerifyOTP from "../api/VerifyOTP";

export function useVerifyOTP() {
  return useApiMutation({
    mutationFn: VerifyOTP,
  });
}
