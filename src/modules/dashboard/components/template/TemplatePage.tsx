"use client";
import { useDashboardStats } from "../../hooks/useDashboardStats";
import ActionsGrid from "../organisms/ActionsGrid";
import DashboardHeader from "../organisms/DashboardHeader";
import RecentActivityList from "../organisms/RecentActivityList";
import RecentSurveysTable from "../organisms/RecentSurveysTable";
import StatusRow from "../organisms/StatusRow";
import SurveyStatusChart from "../organisms/SurveyStatusChart";

export default function TemplatePage() {
  const { dashboardStats, isLoading, isError } = useDashboardStats();

  return (
    <div className="flex flex-col gap-6 p-3">
      <DashboardHeader />
      <StatusRow
        dashboardStats={dashboardStats}
        isLoading={isLoading}
        isError={isError}
      />
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="flex flex-col gap-6 lg:col-span-3">
          <RecentSurveysTable /> <RecentActivityList />
        </div>
        <div className="flex flex-col gap-6 lg:col-span-2">
          <SurveyStatusChart
            dashboardStats={dashboardStats}
            isLoading={isLoading}
            isError={isError}
          />
          <ActionsGrid />
        </div>
      </div>
    </div>
  );
}
