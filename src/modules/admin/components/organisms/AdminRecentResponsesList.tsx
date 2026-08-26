"use client";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import Skeleton from "@/shared/components/atoms/Skeleton";
import ListRowSkeleton from "@/modules/dashboard/components/molecules/ListRowSkeleton";
import { useTranslations } from "next-intl";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getAllResponses } from "@/modules/dashboard/api/getResponses";
import { getAllSurveys } from "@/modules/surveys/api/survey.api";
import AdminResponseRow from "../molecules/AdminResponseRow";
import AdminColumnsTitle from "../molecules/AdminColumnsTitle";
import { useMemo } from "react";
import { Survey } from "@/modules/surveys/api/survey.api";

export default function AdminRecentResponsesList() {
  const t = useTranslations("dashboard.recentSurveys");

  const { data: responsesData, isLoading: responsesLoading } = useApiQuery({
    queryKey: ["dashboard-responses"],
    queryFn: getAllResponses,
  });

  const { data: surveysData, isLoading: surveysLoading } = useApiQuery({
    queryKey: ["surveys"],
    queryFn: getAllSurveys,
  });
   const AllResponsesOfAdminSurveys = useMemo(() => {
      const SurveysId = surveysData?.data.map((survey: Survey) => survey.id) ?? [];
  
      const responsesOfAdminSurveys =
        responsesData?.data.filter((response) =>
          SurveysId.includes(response.surveyId),
        ) ?? [];
      return [...responsesOfAdminSurveys].reverse();
    }, [surveysData, responsesData]);

  const isLoading = responsesLoading || surveysLoading;

  if (isLoading)
    return (
      <div className="ds-bg rounded-2xl ds-shadow-sm p-6 flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-2">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-8 w-16 rounded-lg" />
        </div>
        <div className="flex flex-col">
          {Array.from({ length: 4 }).map((_, i) => (
            <ListRowSkeleton key={i} rightSlot="timestamp" />
          ))}
        </div>
      </div>
    );

  const recent = AllResponsesOfAdminSurveys.slice(0, 4);

  const getSurveyTitle = (surveyId: string) => {
    return (
      surveysData?.data.find((s) => s.id === surveyId)?.title ??
      t("deletedSurvey")
    );
  };

  return (
    <div className="overflow-x-auto ds-bg rounded-2xl ds-shadow-sm p-6 flex flex-col gap-4">
      <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-2">
        <Title
          size="sm"
          variant="dark"
          center={false}
          className="font-semibold normal-case"
        >
          {t("recentResponses")}
        </Title>
        <Button
          variant="blue"
          size="sm"
          center={false}
          tag="link"
          href="/dashboard/responses"
        >
          {t("viewAll")}
        </Button>
      </div>
      <div className="flex flex-col min-w-100">
        {recent.length === 0 ? (
          <Text size="sm" variant="secondary" center={true} className="py-8">
            No responses yet
          </Text>
        ) : (
          <div className="min-w-100">
            <AdminColumnsTitle
              firstCol="dashboard.recentSurveys.surveyTitle"
              secondCol="dashboard.recentSurveys.respondent"
              thirdCol="dashboard.recentSurveys.preview"
              fourthCol="dashboard.recentSurveys.submittedAt"
              widths={{ w1: "25%", w2: "25%", w3: "30%", w4: "20%" }}
            />
            {recent.map((response) => (
              <AdminResponseRow
                key={response.id}
                response={response}
                // surveyId={response.surveyId}
                surveyTitle={getSurveyTitle(response.surveyId)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
