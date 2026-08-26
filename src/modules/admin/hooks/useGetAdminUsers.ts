"use client";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getUsersApi } from "../api/getUsers";

export function useGetAdminUsers() {
  return useApiQuery({
    queryKey: ["users"],
    queryFn: () => getUsersApi(),
    options: { retry: 1 },
  });
}
