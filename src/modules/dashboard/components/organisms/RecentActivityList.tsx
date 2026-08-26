"use client";

import Title from "@/shared/components/atoms/Title";
import { useRecentSurveys } from "../../hooks/useRecentSurveys";
import { useTranslations } from "next-intl";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";

import ActivityItem from "../molecules/ActivityItem";
import Skeleton from "@/shared/components/atoms/Skeleton";
import ListRowSkeleton from "../molecules/ListRowSkeleton";

export default function RecentActivityList() {
  const { data, isLoading } = useRecentSurveys();
  const t = useTranslations("dashboard.recentSurveys");

  if (isLoading)
    return (
      <div className="ds-bg rounded-2xl ds-shadow-sm p-6 flex flex-col gap-4">
        <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-3">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-8 w-16 rounded-lg" />
        </div>
        <div className="flex flex-col">
          {Array.from({ length: 3 }).map((_, i) => (
            <ListRowSkeleton key={i} rightSlot="timestamp" />
          ))}
        </div>
      </div>
    );
  const recent = [...(data?.data ?? [])].reverse().slice(0, 3) ?? [];

  return (
    <div className="ds-bg rounded-2xl ds-shadow-sm p-6 flex flex-col gap-4">
      <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-3">
        <Title
          size="sm"
          variant="dark"
          center={false}
          className="font-semibold capitalize"
        >
          {t("title")}
        </Title>
        <Button
          variant="blue"
          size="sm"
          center={false}
          tag="link"
          href="/dashboard/surveys"
        >
          {t("viewAll")}
        </Button>
      </div>
      <div className="flex flex-col">
        {recent.length === 0 ? (
          <Text size="sm" variant="secondary" center={true} className="py-8">
            No surveys yet
          </Text>
        ) : (
          recent.map((survey) => {
            return <ActivityItem key={survey.id} survey={survey} />;
          })
        )}
      </div>
    </div>
  );
}
