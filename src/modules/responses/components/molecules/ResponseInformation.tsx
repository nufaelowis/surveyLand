"use client";

import { useTranslations } from "next-intl";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { Info, Calendar } from "lucide-react";
import { Response } from "../../api/response.api";

interface Props {
  response: Response;
  surveyTitle: string;
  respondentName: string;
}

export default function ResponseInformation({
  response,
  surveyTitle,
  respondentName,
}: Props) {
  const t = useTranslations("updateResponse");

  return (
    <div className="flex flex-col gap-5 ds-bg p-4 rounded-xl border ds-border-gray ">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Info size={18} className="ds-text-alt" />
        <Title size="sm" variant="primary">
          {t("responseInformation")}
        </Title>
      </div>

      {/* Response ID */}
      <div className="flex flex-col gap-1">
        <Text size="sm" variant="secondary" className="font-medium">
          {t("responseId")}
        </Text>
        <div className="flex items-center justify-between border ds-border-gray rounded-md px-3 py-2">
          <Text size="sm" variant="secondary">
            {response.id}
          </Text>
          <Calendar size={16} className="ds-text-secondary" />
        </div>
      </div>

      {/* Survey */}
      <div className="flex flex-col gap-1">
        <Text size="sm" variant="secondary" className="font-medium">
          {t("survey")}
        </Text>
        <div className="border ds-border-gray rounded-md px-3 py-2">
          <Text size="sm" variant="secondary">
            {surveyTitle}
          </Text>
        </div>
      </div>

      {/* Submitted At */}
      <div className="flex flex-col gap-1">
        <Text size="sm" variant="secondary" className="font-medium">
          {t("submittedAt")}
        </Text>
        <div className="flex items-center gap-2 border ds-border-gray rounded-md px-3 py-2">
          <Calendar size={16} className="ds-text-secondary" />
          <Text size="sm" variant="secondary">
            {new Date(response.submittedAt).toLocaleDateString()}
          </Text>
        </div>
      </div>

      {/* Respondent Name */}
      <div className="flex flex-col gap-1">
        <Text size="sm" variant="secondary" className="font-medium">
          {t("respondentName")}
        </Text>
         <div className="border ds-border-gray rounded-md px-3 py-2">
          <Text size="sm" variant="secondary">
            {respondentName}
          </Text>
        </div>
      </div>
    </div>
  );
}
