import ApiClient from "@/services/ApiClient";

interface CreateUserPayload {
  email: string;
  password: string;
  name: string;
}
interface CreateUserResponse {
  accessToken: string;
  user: {
    email: string;
    name: string;
    id: number;
  };
}

export function createUserApi(
  payload: CreateUserPayload,
): Promise<CreateUserResponse> {
  return ApiClient.post<CreateUserResponse>(`/users`, payload);
}
