import { cn } from "@/lib/cn";
import { Survey } from "../../api/survey.api";

type SurveyStatus = Survey["status"];

interface Props {
  status: SurveyStatus;
  className?: string;
}

const styles: Record<SurveyStatus, string> = {
  open: "ds-badge-gray-bg ds-badge-gray-text",
  draft: "ds-badge-yellow-bg ds-badge-yellow-text",
  published: "ds-badge-teal-bg ds-badge-teal-text",
  closed: "ds-badge-purple-bg ds-badge-purple-text ",
};

export default function StatusBadge({ status, className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold capitalize shrink-0",
        styles[status],
        className,
      )}>
      {status}
    </span>
  );
}
