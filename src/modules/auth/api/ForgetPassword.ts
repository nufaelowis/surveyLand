import ApiClient from "@/services/ApiClient";

export interface ForgetPasswordPayload {
  email: string;
}

export interface ForgetPasswordResponse {
  message: string;
}

export function ForgetPassword(payload: ForgetPasswordPayload): Promise<ForgetPasswordResponse> {
  return ApiClient.post<ForgetPasswordResponse>(`/auth/forgot-password`, payload);
}
