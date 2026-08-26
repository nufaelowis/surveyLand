import Icon from "@/shared/components/atoms/Icon";
import Text from "@/shared/components/atoms/Text";
import { LucideIcon } from "lucide-react";

interface InfoRowProps {
  icon: LucideIcon;
  label: string;
  value: React.ReactNode;
}

export default function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <div className="flex items-center gap-3 py-2.5 border-b last:border-0">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md ds-bg-form">
        <Icon IconComponent={icon} size={15} color="secondary" />
      </div>
      <Text size="sm" variant="secondary" className="shrink-0">
        {label}
      </Text>
      <Text
        size="sm"
        variant="dark"
        className="font-medium ml-auto truncate text-right">
        {value}
      </Text>
    </div>
  );
}
