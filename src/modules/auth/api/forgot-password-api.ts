import ApiClient from "@/services/ApiClient";

export interface ForgotPasswordPayload {
  email: string;
}

export interface ForgotPasswordResponse {
  success: boolean;
  message: string;
  data: {
    otp: string;
  };
}

export function ForgotPassword(payload: ForgotPasswordPayload): Promise<ForgotPasswordResponse> {
  return ApiClient.post<ForgotPasswordResponse>(`/auth/forgot-password`, payload);
}