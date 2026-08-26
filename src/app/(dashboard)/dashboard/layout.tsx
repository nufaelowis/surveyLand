import ProtectedRoute from "@/guards/protectedRoute";
import DashboardTemplate from "@/shared/components/template/DashboardTemplate";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <DashboardTemplate>{children}</DashboardTemplate>
    </ProtectedRoute>
  );
}
