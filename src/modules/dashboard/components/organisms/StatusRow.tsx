"use client";

import Text from "@/shared/components/atoms/Text";
import { STAT_CARDS } from "../../constants/dashboard.constants";
import StatusCard from "../molecules/StatusCard";
import { useTranslations } from "next-intl";
import { DashboardStats } from "../../types/dashboard.types";
import { useMemo } from "react";
import Skeleton from "@/shared/components/atoms/Skeleton";
import { useRecentSurveys } from "../../hooks/useRecentSurveys";
import useGetAllResponses from "../../hooks/useGetAllResponses";
import { Survey } from "@/modules/surveys/api/survey.api";

interface StatsRowProps {
  dashboardStats: DashboardStats;
  isLoading: boolean;
  isError: boolean;
}

export default function StatsRow({
  dashboardStats,
  isLoading,
  isError,
}: StatsRowProps) {
  const t = useTranslations();
  const { data: surveys } = useRecentSurveys();
  const { data: responses } = useGetAllResponses();

  const AllResponsesOfUserSurveys = useMemo(() => {
    const SurveysId = surveys?.data.map((survey: Survey) => survey.id) ?? [];

    const responsesOfUserSurveys =
      responses?.data.filter((response) =>
        SurveysId.includes(response.surveyId),
      ) ?? [];
    return [...responsesOfUserSurveys].reverse();
  }, [surveys, responses]);

  const cards = useMemo(
    () => [
      {
        ...STAT_CARDS.find((card) => card.id === "totalSurveys")!,
        label: t("dashboard.stats.totalSurveys"),
        subtitle: t("dashboard.stats.totalSurveysSubtitle"),
        value: dashboardStats.totalSurveys,
      },
      {
        ...STAT_CARDS.find((card) => card.id === "draftSurveys")!,
        label: t("dashboard.stats.draftSurveys"),
        subtitle: t("dashboard.stats.draftSurveysSubtitle"),
        value: dashboardStats.draftSurveys,
      },
      {
        ...STAT_CARDS.find((card) => card.id === "publishedSurveys")!,
        label: t("dashboard.stats.publishedSurveys"),
        subtitle: t("dashboard.stats.publishedSurveysSubtitle"),
        value: dashboardStats.publishedSurveys,
      },
      {
        ...STAT_CARDS.find((card) => card.id === "totalResponses")!,
        label: t("dashboard.stats.totalResponses"),
        subtitle: t("dashboard.stats.totalResponsesSubtitle"),
        value: AllResponsesOfUserSurveys.length,
      },
    ],
    [dashboardStats, t, AllResponsesOfUserSurveys],
  );

  if (isLoading)
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 p-4 ds-bg rounded-2xl shadow-2xs"
          >
            <Skeleton className="h-14 w-14 rounded-2xl shrink-0" />
            <div className="flex flex-col gap-2 flex-1">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-5 w-12" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        ))}
      </div>
    );
  if (isError)
    return (
      <Text center={true} className="text-red-500">
        Error loading stats
      </Text>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <StatusCard
          key={card.id}
          label={card.label}
          value={card.value}
          subtitle={card.subtitle}
          icon={card.icon}
          bgClass={card.bgClass}
          iconClass={card.iconClass}
        />
      ))}
    </div>
  );
}
