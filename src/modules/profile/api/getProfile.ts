import ApiClient from "@/services/ApiClient";

export interface ProfileData {
  id: string;
  email: string;
  name: string;
  role: string;
  provider: string;
  image: string;
}

export interface GetProfileResponse {
  success: boolean;
  message: string;
  data: ProfileData;
}

export function getProfile(): Promise<ProfileData> {
  return ApiClient.get<ProfileData>(`/auth/profile`);
}
