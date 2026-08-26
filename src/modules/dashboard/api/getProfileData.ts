import ApiClient from "@/services/ApiClient";

interface Response {
  id: string;
  email: string;
  name: string;
  role: string;
  provider: string;
  image: string;
}
export function getProfileData(): Promise<Response> {
  return ApiClient.get<Response>("/auth/profile");
}
