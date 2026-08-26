import { DashboardStats } from "@/modules/dashboard/types/dashboard.types";

export interface AdminDashboardStats extends DashboardStats {
  totalUsers: number;
}
