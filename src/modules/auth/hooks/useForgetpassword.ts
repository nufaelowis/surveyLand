"use client";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import {
  ForgetPassword,
  ForgetPasswordPayload,
  ForgetPasswordResponse,
} from "../api/ForgetPassword";

export default function useForgetpassword() {
  return useApiMutation<ForgetPasswordPayload, ForgetPasswordResponse>({
    mutationFn: ForgetPassword,
  });
}
