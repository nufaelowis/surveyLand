"use client";
import HeaderDashboard from "@/modules/dashboard/components/molecules/HeaderDashboard";
import AdminStatsRow from "@/modules/admin/components/organisms/AdminStatsRow";
import { useAdminDashboardStats } from "@/modules/admin/hooks/useAdminDashboardStats";
import AllResponsesTable from "@/modules/admin/components/organisms/AllResponsesTable";

export default function Page() {
  const { adminDashboardStats, isLoading, isError } = useAdminDashboardStats();
  return (
    <div className="p-3 min-w-0">
      <HeaderDashboard
        text="dashboard.responses.view"
        title="dashboard.responses.title"
        isBtn={false}
      />
      <div className="flex flex-col gap-4 min-w-0">
        <AdminStatsRow
          adminDashboardStats={adminDashboardStats}
          isLoading={isLoading}
          isError={isError}
        />
        <AllResponsesTable/>
      </div>
    </div>
  );
}
