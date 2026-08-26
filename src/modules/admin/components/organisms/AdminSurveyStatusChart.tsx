"use client";

import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import { useTranslations } from "next-intl";
import DonutChart from "@/modules/dashboard/components/molecules/DonutChart";
import { AdminDashboardStats } from "../../types/admin.types";
import Skeleton from "@/shared/components/atoms/Skeleton";
import AdminChartItem from "../molecules/AdminChartItem";

const ADMIN_CHART_COLORS = {
  draft: "#0AB4C5",
  published: "#4CAF82",
  closed: "#E8A87C",
};

interface AdminSurveyStatusChartProps {
  adminDashboardStats: AdminDashboardStats;
  isLoading: boolean;
  isError: boolean;
  centerContent?: "total" | React.ReactNode;
}

export default function AdminSurveyStatusChart({
  adminDashboardStats,
  isLoading,
  isError,
  centerContent = "total",
}: AdminSurveyStatusChartProps) {
  const t = useTranslations("dashboard.stats");

  const total = adminDashboardStats.totalSurveys || 1;
  const publishedCount = adminDashboardStats.publishedSurveys;
  const draftCount = adminDashboardStats.draftSurveys;
  const closedCount = total - publishedCount - draftCount;

  const published = Math.round((publishedCount / total) * 100);
  const draft = Math.round((draftCount / total) * 100);
  const closed = 100 - published - draft;

  const chartData = [
    {
      label: t("draft"),
      count: draftCount,
      value: draft,
      color: ADMIN_CHART_COLORS.draft,
    },
    {
      label: t("published"),
      count: publishedCount,
      value: published,
      color: ADMIN_CHART_COLORS.published,
    },
    {
      label: t("closed"),
      count: closedCount,
      value: closed,
      color: ADMIN_CHART_COLORS.closed,
    },
  ];

  if (isLoading)
    return (
      <div className="ds-bg rounded-2xl ds-shadow-sm p-6 flex flex-col">
        <Skeleton className="h-5 w-40 mb-6" />
        <div className="flex items-center justify-between flex-1 my-auto gap-6">
          <Skeleton className="w-44 h-44 rounded-full shrink-0" />
          <div className="flex flex-col gap-4 flex-1">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
          </div>
        </div>
      </div>
    );

  if (isError)
    return (
      <Text center={true} className="text-red-500">
        Error loading stats
      </Text>
    );

  return (
    <div className="ds-bg rounded-2xl ds-shadow-sm p-6 flex flex-col gap-6 h-full">
      <Title size="sm" variant="dark" className="font-semibold capitalize">
        {t("overviewTitle")}
      </Title>
      <div className="max-w-full flex flex-col lg:flex-row items-center gap-6 justify-center pt-5">
        <div className="relative shrink-0 w-44 h-44">
          <DonutChart segments={chartData} />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {centerContent === "total" ? (
              <>
                <Text
                  size="sm"
                  variant="dark"
                  center={true}
                  className="font-bold text-lg">
                  {adminDashboardStats.totalSurveys}
                </Text>
                <Text size="xs" variant="secondary" center={true}>
                  Total
                </Text>
              </>
            ) : (
              centerContent
            )}
          </div>
        </div>
        <div className="flex flex-col gap-4 flex-1">
          {chartData.map((item) => (
            <AdminChartItem
              key={item.label}
              label={item.label}
              count={item.count}
              percentage={item.value}
              color={item.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
