"use client";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { GetResponseById } from "../api/GetResponseById";

interface Prop {
  responseId: string;
}
export function useGetResponseById({ responseId }: Prop) {
  return useApiQuery({
    queryKey: ["response"],
    queryFn: () => GetResponseById({ responseId }),
    options: {
      retry: 1,
      enabled: !!responseId,
    },
  });
}
