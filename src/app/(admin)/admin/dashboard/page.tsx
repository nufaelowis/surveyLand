"use client";

import AdminActionsGrid from "@/modules/admin/components/organisms/AdminActionsGrid";
import AdminRecentResponsesList from "@/modules/admin/components/organisms/AdminRecentResponsesList";
import AdminRecentSurveysTable from "@/modules/admin/components/organisms/AdminRecentSurveysTable";
import AdminStatsRow from "@/modules/admin/components/organisms/AdminStatsRow";
import AdminSurveyStatusChart from "@/modules/admin/components/organisms/AdminSurveyStatusChart";
import { useAdminDashboardStats } from "@/modules/admin/hooks/useAdminDashboardStats";
import DashboardHeader from "@/modules/dashboard/components/organisms/DashboardHeader";
import { Users } from "lucide-react";

export default function AdminDashboardPage() {
  const { adminDashboardStats, isLoading, isError } = useAdminDashboardStats();
  return (
    <div className="flex flex-col gap-6 pb-6 p-4">
      <DashboardHeader />
      <AdminStatsRow
        adminDashboardStats={adminDashboardStats}
        isLoading={isLoading}
        isError={isError}
      />
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2 h-full">
          <AdminSurveyStatusChart
            adminDashboardStats={adminDashboardStats}
            isLoading={isLoading}
            isError={isError}
          />
        </div>
        <div className="lg:col-span-3">
          <AdminRecentSurveysTable />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <AdminRecentResponsesList />
        </div>
        <div className="lg:col-span-2">
          <AdminSurveyStatusChart
            adminDashboardStats={adminDashboardStats}
            isLoading={isLoading}
            isError={isError}
            centerContent={<Users size={32} className="text-gray-400" />}
          />
        </div>
      </div>
      <AdminActionsGrid />
    </div>
  );
}
