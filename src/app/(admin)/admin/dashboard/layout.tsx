import ProtectedAdminRoute from "@/guards/ProtectedAdminRoute";
import AdminTemplate from "@/modules/admin/template/AdminTemplate";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedAdminRoute>
      <AdminTemplate>{children}</AdminTemplate>
    </ProtectedAdminRoute>
  );
}
