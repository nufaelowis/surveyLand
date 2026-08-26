import Text from "@/shared/components/atoms/Text";

interface Props {
  title: string;
  value: string | number;
}

export default function OverviewItem({ title, value }: Props) {
  return (
    <div className="space-y-1">
      <Text size="md" className="text-gray-500">
        {title}
      </Text>

      <Text size="sm">{value}</Text>
    </div>
  );
}
