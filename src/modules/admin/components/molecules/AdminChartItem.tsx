import Text from "@/shared/components/atoms/Text";

interface AdminChartItemProps {
  label: string;
  count: number;
  percentage: number;
  color: string;
}

export default function AdminChartItem({
  label,
  count,
  percentage,
  color,
}: AdminChartItemProps) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="h-2 w-2 rounded-full shrink-0"
        style={{ backgroundColor: color }}
      />
      <Text
        size="sm"
        variant="dark"
        center={false}
        className="font-semibold flex-1">
        {label}
      </Text>
      <Text
        size="sm"
        variant="dark"
        center={false}
        className="font-semibold w-8 text-right">
        {count}
      </Text>
      <Text
        size="sm"
        variant="secondary"
        center={false}
        className="w-12 text-right">
        {percentage}%
      </Text>
    </div>
  );
}
