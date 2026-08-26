import StatusBadge from "@/modules/surveys/components/atoms/StatusBadge";
import CountLabel from "@/modules/dashboard/components/atoms/CountLabel";
import SurveyTitle from "@/modules/dashboard/components/molecules/SurveyTitle";
import Text from "@/shared/components/atoms/Text";

interface AdminSurveyRowProps {
  title: string;
  status: "open" | "draft" | "published" | "closed";
  updatedAt: string;
  responsesCount: number;
  bgClass: string;
  iconClass: string;
  icon: React.ElementType;
}

export default function AdminSurveyRow({
  title,
  status,
  updatedAt,
  responsesCount,
}: AdminSurveyRowProps) {
  const formattedDate = new Date(updatedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="flex items-center w-full py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <div className="flex items-center gap-3 w-[30%]">
        <SurveyTitle title={title} updatedAt={updatedAt} />
      </div>
      <div className="w-[25%] flex justify-center">
        <StatusBadge status={status} />
      </div>
      <div className="w-[20%] flex justify-center">
        <CountLabel count={responsesCount} label="Responses" />
      </div>
      <div className="w-[25%] flex justify-end mr-2">
        <Text size="xs" variant="dark" center={false}>
          {formattedDate}
        </Text>
      </div>
    </div>
  );
}
