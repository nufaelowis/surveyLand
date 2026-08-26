import { cn } from "@/lib/cn";
interface Props {
  size?: number;
  color?: "black" | "disabled" | "white" | "red" | "alt" | "secondary";
  className?: string;
  IconComponent: React.ComponentType<{
    size?: number;
    className?: string;
  }>;
}
export default function Icon({
  IconComponent,
  color = "black",
  size,
  className,
}: Props) {
  const colors = {
    black: "ds-text-primary",
    disabled: "ds-text-disabled",
    white: "ds-text-white",
    red: "text-red-500",
    secondary: "ds-text-secondary",
    alt: "ds-text-alt",
  };
  return <IconComponent size={size} className={cn(colors[color], className)} />;
}
