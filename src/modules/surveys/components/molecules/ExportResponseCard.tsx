import { ExportRow } from "@/modules/surveys/api/exportApi";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";

interface Props {
  row: ExportRow;
  index: number;
}

export default function ExportResponseCard({ row, index }: Props) {
  const answers = Object.values(row.answers);
  const t= useTranslations("dashboard.export");

  return (
    <div className="rounded-xl border ds-border p-4 ds-bg space-y-4">
      <div className="flex justify-between items-center">
        <Text center={true} className="font-semibold">{t("response")} {" "} #{index + 1}</Text>

        <Text size="sm" center={true}>{new Date(row.submittedAt).toLocaleDateString()}</Text>
      </div>

      <div>
        <Text center={true} size="sm" className="text-gray-500">
          {t("respondentName")}
        </Text>

        <Text center={true}>{row.respondentName}</Text>
      </div>

      <div>
        <Text center={true} size="sm" className="text-gray-500">
          {t("respondentEmail")}
        </Text>

        <Text center={true}>{row.respondentEmail}</Text>
      </div>

      <div className="space-y-3">
        {answers.map((answer, i) => (
          <div key={i} className="border-t pt-2">
            <Text size="sm" center={true} className="text-gray-500">
              {t("question")} {" "} {i + 1}
            </Text>

            <Text center={true}>{answer || "-"}</Text>
          </div>
        ))}
      </div>
    </div>
  );
}
