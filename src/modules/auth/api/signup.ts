import ApiClient from "@/services/ApiClient";

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
}

export interface SignupResponse {
  success: boolean;
  message: string;
  data: {
    otp: string;
  };
}

export function signup(payload: SignupPayload): Promise<SignupResponse> {
  return ApiClient.post<SignupResponse>(`/auth/register`, payload);
}
