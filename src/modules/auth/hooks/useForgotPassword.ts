import { useMutation } from "@tanstack/react-query";
import { ForgotPassword, ForgotPasswordPayload, ForgotPasswordResponse } from "../api/forgot-password-api";

export const useForgotPassword = () => {
  return useMutation<ForgotPasswordResponse, Error, ForgotPasswordPayload>({
    mutationFn: (payload: ForgotPasswordPayload) => ForgotPassword(payload),
  });
};