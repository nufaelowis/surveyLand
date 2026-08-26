import ApiClient from "@/services/ApiClient";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  accessToken: string;
  refreshToken: string;
  user: {
    email: string;
    name: string;
    id: number;
    role: string;
  };
}

export function Login(payload: LoginPayload): Promise<LoginResponse> {
  return ApiClient.post<LoginResponse>(`/auth/login`, payload);
}
