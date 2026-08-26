"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getAllResponses } from "@/modules/dashboard/api/getResponses";
import { getAllSurveys } from "@/modules/surveys/api/survey.api";
import { useGetAdminUsers } from "./useGetAdminUsers";


export function useAdminDashboardStats() {
  const {
    data: responsesData,
    isLoading: responsesLoading,
    isError: responsesError,
  } = useApiQuery({
    queryKey: ["dashboard-responses"],
    queryFn: getAllResponses,
  });

  const {
    data: surveydata,
    isLoading: surveyLoading,
    isError: surveyError,
  } = useApiQuery({
    queryKey: ["surveys"],
    queryFn: getAllSurveys,
  });

  const {
    data: usersData,
    isLoading: usersLoading,
    isError: usersError,
  } = useGetAdminUsers();

  const totalSurveys = surveydata?.total ?? 0;
  const draftSurveys =
    surveydata?.data.filter((s) => s.status === "draft").length ?? 0;
  const publishedSurveys =
    surveydata?.data.filter((s) => s.status === "published").length ?? 0;
  const totalResponses = responsesData?.data.length ?? 0;
  const totalUsers = usersData?.length ?? 0;

  return {
    adminDashboardStats: {
      totalSurveys,
      draftSurveys,
      publishedSurveys,
      totalResponses,
      totalUsers,
    },
    isLoading: surveyLoading || responsesLoading || usersLoading,
    isError: surveyError || responsesError || usersError,
  };
}
