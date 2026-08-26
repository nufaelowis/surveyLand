import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { User } from "../types/dashboard.types";
import { getAllUsers } from "../api/getAllUsers";

export function useUsers() {
  return useApiQuery<User[]>({
    queryKey: ["users"],
    queryFn: getAllUsers,
  });
}
