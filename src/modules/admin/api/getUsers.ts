import ApiClient from "@/services/ApiClient";

interface UserData {
  email: string;
  password: string;
  name: string;
  id: number;
}

export function getUsersApi(): Promise<UserData[]> {
  return ApiClient.get<UserData[]>("/auth/users");
}
