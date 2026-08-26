import { useTranslations } from "next-intl";
import ExportStat from "../atoms/ExportStat";

interface Props {
  totalResponses: number;
  totalQuestions: number;
  totalShowing?: number | string;
}

export default function ExportSummaryCard({
  totalResponses,
  totalQuestions,
  totalShowing = "",
}: Props) {
  const t= useTranslations("dashboard.export")
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 ">
      <ExportStat label={t("responses")}  value={totalResponses} variant="gray" />

      <ExportStat label={t("questions")} value={totalQuestions} variant="orange" />

      <ExportStat
        label={t("showingRows")}
        value={totalShowing}
        variant="green"
      />
    </div>
  );
}
