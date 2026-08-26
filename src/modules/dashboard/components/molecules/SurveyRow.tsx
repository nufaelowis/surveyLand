import DotsMenu from "@/shared/DotsMenu";
import StatusBadge from "../../../surveys/components/atoms/StatusBadge";
import CountLabel from "../atoms/CountLabel";
import IconBox from "../atoms/IconBox";
import SurveyTitle from "./SurveyTitle";

interface SurveyRowProps {
  title: string;
  status: "open" | "draft" | "published" | "closed";
  updatedAt: string;
  responsesCount: number;
  bgClass: string;
  iconClass: string;
  icon: React.ElementType;
}
export default function SurveyRow({
  title,
  status,
  updatedAt,
  responsesCount,
  icon,
  bgClass,
  iconClass,
}: SurveyRowProps) {
  return (
    <div className="flex items-center w-full py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <div className="flex items-center gap-3 w-[30%]">
        <IconBox icon={icon} bgClass={bgClass} iconClass={iconClass} />
        <SurveyTitle title={title} updatedAt={updatedAt} />
      </div>
      <div className="w-[25%] flex justify-center">
        <StatusBadge status={status} />
      </div>
      <div className="w-[20%] flex justify-center">
        <CountLabel count={responsesCount} label="Responses" />
      </div>
      <div className="w-[22%] flex justify-end">
        <DotsMenu />
      </div>
    </div>
  );
}
