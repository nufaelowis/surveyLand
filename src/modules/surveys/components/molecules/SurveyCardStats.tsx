"use client";

import { Calendar, Clock, HelpCircle } from "lucide-react";
import Text from "@/shared/components/atoms/Text";
import Icon from "@/shared/components/atoms/Icon";
import { timeAgo } from "@/shared/utils/TimeAgo";
import { useTranslations } from "next-intl";

interface Props {
  questionsCount: number;
  deadline: string;
  updatedAt: string;
}

export default function SurveyCardStats({
  questionsCount,
  deadline,
  updatedAt,
}: Props) {
  const t = useTranslations("surveys.header");
  const tTime = useTranslations("common.timeAgo");

  const formattedDeadline = new Date(deadline).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="grid grid-cols-2 gap-1 mt-1 pt-2 border-t-2 border-gray-200 dark:border-gray-800">
      <div className="flex items-center gap-1">
        <Icon IconComponent={HelpCircle} size={13} color="disabled" />
        <Text size="xs" variant="secondary" className="font-medium">
          {questionsCount} {t("questions")}
        </Text>
      </div>
      <div className="flex items-center gap-1">
        <Icon IconComponent={Clock} size={13} color="disabled" />
        <Text size="xs" variant="secondary" className="font-medium">
          {timeAgo(updatedAt, tTime)}
        </Text>
      </div>
      <div className="flex items-center gap-1">
        <Icon IconComponent={Calendar} size={13} color="disabled" />
        <Text size="xs" variant="secondary" className="font-medium">
          {t("deadline")} {formattedDeadline}
        </Text>
      </div>
    </div>
  );
}
