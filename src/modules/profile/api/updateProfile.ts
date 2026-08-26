import ApiClient from "@/services/ApiClient";
import { ProfileData } from "./getProfile";

export interface UpdateProfilePayload {
  name?: string;
  password?: string;
  image?: File | string;
}

export interface UpdateProfileResponse {
  success: boolean;
  message: string;
  data: ProfileData;
}

export function updateProfile(
  payload: UpdateProfilePayload,
): Promise<UpdateProfileResponse> {
  const formData = new FormData();
  if (payload.name) formData.append("name", payload.name);
  if (payload.password) formData.append("password", payload.password);
  if (payload.image) formData.append("image", payload.image);

  return ApiClient.patch<UpdateProfileResponse>(`/auth/profile`, formData);
}
