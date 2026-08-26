import Icon from "@/shared/components/atoms/Icon";
import Text from "@/shared/components/atoms/Text";
import { ComponentType } from "react";
interface Props {
  icon: ComponentType<{
    size?: number;
    className?: string;
  }>;
  text: string;
}

export default function SurveyMeta({ icon, text }: Props) {
  return (
    <div className="flex items-center gap-2 rounded-md border border-gray-200 px-3 py-1">
      <Icon IconComponent={icon} size={14} />

      <Text size="xs">{text}</Text>
    </div>
  );
}
