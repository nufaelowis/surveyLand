"use client";
import useGetAllResponses from "@/modules/dashboard/hooks/useGetAllResponses";
import { useRecentSurveys } from "@/modules/dashboard/hooks/useRecentSurveys";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import ResponsesRow from "../molecules/ResponsesRow";
import Pagination from "@/modules/surveys/components/molecules/Pagination";
import Loading from "@/app/loading";

export default function ResponsesTable() {
  const t = useTranslations("dashboard.ResponsesTable");
  const { data: AllSurveysOfUser, isPending: PendingSurveys } =
    useRecentSurveys();
  const { data: AllResponses, isPending: PendingResponses } =
    useGetAllResponses();

  const AllResponsesOfUserSurveys = useMemo(() => {
    const AllSurveysId =
      AllSurveysOfUser?.data.map((survey) => survey.id) ?? [];

    const responses =
      AllResponses?.data.filter((response) =>
        AllSurveysId.includes(response.surveyId),
      ) ?? [];

    return [...responses].reverse();
  }, [AllResponses, AllSurveysOfUser]);

  const [currentPage, setCurrentPage] = useState(1);
  const responsesPerPage = 5;
  const startIndex = (currentPage - 1) * responsesPerPage;
  const endIndex = startIndex + responsesPerPage;
  const paginatedResponses = AllResponsesOfUserSurveys.slice(
    startIndex,
    endIndex,
  );
  const totalPages = Math.ceil(
    AllResponsesOfUserSurveys.length / responsesPerPage,
  );

  if (PendingResponses || PendingSurveys) {
    return <Loading />;
  }

  if (AllResponsesOfUserSurveys.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-16 rounded-xl border ds-bg">
        <Text className="ds-text-secondary text-sm">{t("noResponses")}</Text>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Table */}
      <div className="overflow-x-auto rounded-xl border ds-bg">
        <table className="w-full min-w-250 border-separate border-spacing-y-2">
          <thead className="border-b border-ds-border">
            <tr className="text-left ds-text-secondary ds-text-sm">
              <th className="px-3 md:px-6 py-4 font-medium text-center">ID</th>
              <th className="px-3 md:px-6 py-4 font-medium text-start">
                {t("respondent")}
              </th>
              <th className="px-3 md:px-6 py-4 font-medium text-center">
                {t("email")}
              </th>
              <th className="px-3 md:px-6 py-4 font-medium text-center">
                {t("surveyId")}
              </th>
              <th className="px-3 md:px-6 py-4 font-medium text-center">
                {t("answers")}
              </th>
              <th className="px-3 md:px-6 py-4 text-center font-medium">
                {t("submittedAt")}
              </th>
              <th className="px-3 md:px-6 py-4 text-center font-medium">
                {t("actions")}
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedResponses.map((response, index) => (
              <ResponsesRow
                key={response.id}
                response={response}
                index={startIndex + index + 1}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
        <Text className="text-xs ds-text-secondary px-2">
          {t("showing", {
            from: startIndex + 1,
            to: Math.min(endIndex, AllResponsesOfUserSurveys.length),
            total: AllResponsesOfUserSurveys.length,
          })}
        </Text>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
