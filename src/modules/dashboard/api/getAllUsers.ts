import ApiClient from "@/services/ApiClient";
import { User } from "../types/dashboard.types";

export function getAllUsers(): Promise<User[]> {
  return ApiClient.get<User[]>("/auth/users");
}
