import Icon from "@/shared/components/atoms/Icon";
import Text from "@/shared/components/atoms/Text";
import { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  label: string;
  count: number;
}

export default function QuestionStatBox({ icon, label, count }: Props) {
  return (
    <div className="flex-1 flex items-center gap-2.5 rounded-lg border ds-border-gray px-3 py-2.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full ds-bg-form">
        <Icon IconComponent={icon} size={15} color="secondary" />
      </div>
      <div className="flex flex-col leading-tight min-w-0">
        <Text size="xs" variant="secondary" className="truncate">
          {label}
        </Text>
        <Text size="sm" className="font-semibold">
          {count}
        </Text>
      </div>
    </div>
  );
}
