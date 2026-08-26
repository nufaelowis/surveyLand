
import ProtectedRoute from "@/guards/protectedRoute";
import SurveysPageTemplate from "@/modules/surveys/SurveysPageTemplate";
import DashboardTemplate from "@/shared/components/template/DashboardTemplate";

export default function Page() {
  
  return (
    <ProtectedRoute>
      <DashboardTemplate>
        <SurveysPageTemplate />
      </DashboardTemplate>
    </ProtectedRoute>
  );
}
