import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import IconBox from "../atoms/IconBox";
interface StatCardProps {
  label: string;
  value: number;
  subtitle: string;
  icon: React.ElementType;
  bgClass: string;
  iconClass: string;
}
export default function StatusCard({
  label,
  value,
  subtitle,
  icon,
  bgClass,
  iconClass,
}: StatCardProps) {
  return (
    <div className="flex items-center gap-4 p-4 ds-bg rounded-2xl shadow-2xs hover:shadow-sm cursor-pointer">
      <IconBox icon={icon} bgClass={bgClass} iconClass={iconClass} />
      <div className="flex flex-col gap-1">
        <Text size="sm" variant="secondary" center={false}>
          {label}
        </Text>
        <Title size="sm" variant="dark" className="font-semibold">
          {value}
        </Title>
        <Text size="xs" variant="secondary" center={false}>
          {subtitle}
        </Text>
      </div>
    </div>
  );
}
