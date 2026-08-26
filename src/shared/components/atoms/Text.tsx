import { cn } from "@/lib/cn";
interface Props {
  children: React.ReactNode;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  variant?: "secondary" | "disabled" | "dark" | "basic" | "alt" | "black" | "white";
  center?: boolean;
  className?: string;
}
export default function Text({
  children,
  size = "md",
  variant = "secondary",
  center = false,
  className = "p-0 capitalize font-regular",
}: Props) {
  const sizes = {
    xs: "ds-text-xs",
    sm: "ds-text-sm",
    md: "ds-text-base",
    lg: "ds-text-lg",
    xl: "ds-text-xl",
  };
  const variants = {
    secondary: "ds-text-secondary ",
    disabled: "ds-text-disabled",
    dark: "text-[var(--color-text-primary)]",
    basic: "ds-text-white",
    alt: "ds-text-alt",
    black: "ds-text-black",
    white: "text-white"
  };
  return (
    <>
      <p
        className={cn(
          sizes[size],
          variants[variant],
          center ? "text-center" : "",
          className,
        )}
      >
        {children}
      </p>
    </>
  );
}
