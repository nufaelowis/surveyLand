import { ExportRow } from "@/modules/surveys/api/exportApi";
import { useTranslations } from "next-intl";

interface Props {
  rows: ExportRow[];
}

export default function ExportResponsesTable({ rows }: Props) {
  const t= useTranslations("dashboard.export");
  return (
    <div className="overflow-x-auto rounded-xl border ds-border">
      <table className="min-w-[900px] w-full">
        <thead>
          <tr className="bg-gray-200 text-black">
            <th className="text-center align-top px-5 py-4 font-semibold text-xs whitespace-nowrap ">
              ID
            </th>
            <th className="text-center align-top px-5 py-4 font-semibold text-xs whitespace-nowrap">
              {t("respondentName")}
            </th>
            <th className="text-center align-top px-5 py-4 font-semibold text-xs whitespace-nowrap">
              {t("respondentEmail")}
            </th>
            <th className="text-left align-top px-5 py-4 font-semibold text-xs whitespace-nowrap">
              {t("q1")}
            </th>
            <th className="text-center align-top px-5 py-4 font-semibold text-xs whitespace-nowrap">
              {t("q2")}
            </th>
            <th className="text-center align-top px-5 py-4 font-semibold text-xs whitespace-nowrap">
              {t("q3")}
            </th>
            <th className="text-center align-top px-5 py-4 font-semibold text-xs whitespace-nowrap">
              {t("submittedAt")}
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => {
            const answers = Object.values(row.answers);

            return (
              <tr key={row.id} className="bg-gray-100 text-black">
                <td className="align-top px-5 py-4 text-xs text-center">{index + 1}</td>
                <td className="align-top px-5 py-4 text-xs text-center">
                  {row.respondentName}
                </td>
                <td className="align-top px-5 py-4 text-xs text-center">
                  {row.respondentEmail}
                </td>
                <td className="align-top px-5 py-4 text-xs text-center">
                  {answers[0] ?? "-"}
                </td>
                <td className="align-top px-5 py-4 text-xs text-center">
                  {answers[1] ?? "-"}
                </td>
                <td className="align-top px-5 py-4 text-xs text-center">
                  {answers[2] ?? "-"}
                </td>
                <td className="align-top px-5 py-4 text-xs text-center">
                  {new Date(row.submittedAt).toLocaleDateString()}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
