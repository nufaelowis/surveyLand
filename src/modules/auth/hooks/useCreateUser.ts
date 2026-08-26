"use client";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { createUserApi } from "../api/create-user-api";
import { TokenService } from "@/services/tokenService";
import { useQueryClient } from "@tanstack/react-query";

export function useCreateUser() {
  const queryClient = useQueryClient();
  return useApiMutation({
    mutationFn: createUserApi,
    options: {
      onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["users"] });
        TokenService.setToken(data.accessToken);
      },
    },
  });
  // return useApiMutation({
  //   mutationFn: CreateUserApi,
  //   options: {
  //     onSuccess: (data) => {
  //       queryClient.invalidateQueries({ queryKey: ["users"] });
  //       TokenService.setToken(data.accessToken);
  //     },
  //   },
  // });
}
