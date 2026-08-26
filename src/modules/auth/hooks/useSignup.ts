"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { signup } from "../api/signup";

export function useSignup() {
  return useApiMutation({
    mutationFn: signup,
  });
}
