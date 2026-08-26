"use client";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getQuestionsUsePublicLink } from "../api/getQuestionsUsePublicLink";

interface Prop {
  link: string;
}
export function useGetQuestionsUsePublicLink({ link }: Prop) {
  return useApiQuery({
    queryKey: ["surveys", "questions"],
    queryFn: () => getQuestionsUsePublicLink({ link }),
    options: {
      retry: 1,
    },
  });
}
