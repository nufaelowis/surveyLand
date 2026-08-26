"use client";
import ExportSummaryCard from "@/modules/surveys/components/organisms/ExportSummaryCard";
import ExportResponsesTable from "@/modules/surveys/components/organisms/ExportResponesTable";
import ExportSettingsPanel from "@/modules/surveys/components/organisms/ExportPanel";
import { useExportSurvey } from "../../hooks/useExportSurvey";
import { exportToExcel } from "../../utils/exportToExcel";
import HeaderDashboard from "@/modules/dashboard/components/molecules/HeaderDashboard";
import Title from "@/shared/components/atoms/Title";
import InfoBox from "../molecules/InfoBox";
import { useState } from "react";
import ExportResponsesCards from "./ExportResponsesCards";
import { useTranslations } from "next-intl";
import Loading from "@/app/loading";
import Icon from "@/shared/components/atoms/Icon";
import Text from "@/shared/components/atoms/Text";
import { Inbox } from "lucide-react";
interface Props {
  surveyId: string;
}
export default function ExportOverview({ surveyId }: Props) {
  const { data, isPending } = useExportSurvey(surveyId);
  const [fileName, setFileName] = useState(data?.data.surveyTitle ?? "Survey");
  const t=useTranslations("dashboard.export");

  if (isPending) {
    return <Loading />;
  }
 if (!data?.data.rows.length) {
   return (
     <div className="flex flex-col items-center justify-center gap-3 py-40 px-4">
       <div className="flex h-16 w-16 items-center justify-center rounded-full ds-bg-form">
         <Icon IconComponent={Inbox} size={28} color="secondary" />
       </div>
       <Title size="sm" variant="dark" className="font-semibold">
         {t("noResponsesTitle")}
       </Title>
       <Text size="sm" variant="secondary" className="max-w-xs text-center">
         {t("noResponsesText")}
       </Text>
     </div>
   );
 }

  return (
    <>
      <HeaderDashboard
        title="dashboard.export.title"
        text="dashboard.export.description"
        isBtn={true}
        selectedSurveyId={surveyId}
      />
      <div className="grid lg:grid-cols-[1fr_260px] gap-3 ">
        <div className="min-w-0 space-y-6 ds-bg p-5 rounded-lg">
          <div className="flex flex-col md:flex-row gap-1 p">
            <Title size="md" className="mx-3 font-semibold">
              {t("responsesPreview")}
            </Title>
            <ExportSummaryCard
              totalResponses={data?.data.count ?? 0}
              totalQuestions={data?.data.headers.length ?? 0}
              totalShowing={data?.data.rows.length}
            />
          </div>
          <InfoBox />
          <div className="hidden lg:block">
            <ExportResponsesTable rows={data?.data.rows ?? []} />
          </div>
          <div className="block lg:hidden">
            <ExportResponsesCards rows={data?.data.rows ?? []} />
          </div>
        </div>

        <ExportSettingsPanel
          fileName={fileName}
          onFileNameChange={setFileName}
          includeName={true}
          includeEmail={true}
          includeDate={true}
          onToggleName={() => {}}
          onToggleEmail={() => {}}
          onToggleDate={() => {}}
          onExport={() => {
            exportToExcel(data.data.rows, data.data.headers, fileName);
          }}
        />
      </div>
    </>
  );
}
