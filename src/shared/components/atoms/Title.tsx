import { cn } from "@/lib/cn";
interface Props {
  children: React.ReactNode;
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "xxxl";
  variant?: "primary" | "alt" | "dark" | "basic" | "secondary";
  center?: boolean;
  className?: string;
  style?: React.CSSProperties;
}
export default function Title({
  children,
  size = "xl",
  variant = "primary",
  center = false,
  className = "p-0 capitalize font-bold",
}: Props) {
  const sizes = {
    xs: "text-xs",
    sm: "text-sm",
    md: "text-2xl",
    lg: "text-3xl",
    xl: "text-4xl",
    xxl: "ds-text-5xl",
    xxxl: "text-6xl",
  };
  const variants = {
    primary: "ds-text-primary",
    secondary: "ds-text-secondary",
    alt: "ds-text-alt",
    dark: "text-[var(--color-text-primary)]",
    basic: "ds-text-white",
  };
  return (
    <>
      <h2
        className={cn(
          sizes[size],
          variants[variant],
          center ? "text-center" : "",
          className,
        )}
      >
        {children}
      </h2>
    </>
  );
}
