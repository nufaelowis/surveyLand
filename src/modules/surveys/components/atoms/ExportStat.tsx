import Text from "@/shared/components/atoms/Text";
import { cn } from "@/lib/utils";
interface Props {
  label: string;
  value: string | number;
  variant: "gray" | "green" | "orange";
}

export default function ExportStat({ label, value, variant }: Props) {
  const variants = {
    gray: "bg-gray-300",
    green: "bg-green-300",
    orange: "bg-orange-300",
  };

  return (
    <div
      className={cn(" flex p-2 rounded-md gap-1", variants[variant])}
    >
      <Text variant="black">{label}</Text>
      <Text variant="black">{value}</Text>
    </div>
  );
}
