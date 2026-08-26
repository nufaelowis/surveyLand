import Button from "@/shared/components/atoms/Button";
import Icon from "@/shared/components/atoms/Icon";
import Link from "next/link";
import { ComponentType } from "react";

interface ActionButtonProps {
  icon: ComponentType<{ className?: string }>;
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "outline1" | "red" | "primary";
  iconColor?: "red" | "secondary" | "white" | "disabled" | "black" | "alt";
  loading?: boolean;
}

export default function ActionButton({
  icon,
  label,
  href,
  onClick,
  variant = "outline1",
  iconColor = "secondary",
  loading = false,
}: ActionButtonProps) {
  const content = (
    <Button
      size="sm"
      className="h-10 gap-2 w-full mt-3 ds-text-secondary"
      variant={variant}
      onClick={!href ? onClick : undefined}
      loading={loading}>
      <Icon IconComponent={icon} size={20} color={iconColor} />
      {label}
    </Button>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {content}
      </Link>
    );
  }
  return content;
}
