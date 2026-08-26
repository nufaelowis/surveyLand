import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import Link from "next/link";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "ghost"
    | "outline1"
    | "orange"
    | "white"
    | "red"
    | "blue"
    | "outline2"
    | "outline3";
  tag?: "button" | "link";
  href?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  loading?: boolean;
  fullWidth?: boolean;
  center?: boolean;
  isRounded?: boolean;
}

/**
 * Reusable Button component that supports both native button
 * and Next.js Link behaviors with multiple variants and sizes.
 *
 * @component
 *
 * @param {ButtonProps} props - Component props
 *
 * @param {ReactNode} [props.children]
 * Content displayed inside the button.
 *
 * @param {"primary" | "secondary" | "ghost" | "outline1 | "orange" | "blue"} [props.variant="primary"]
 * Visual style variant of the button.
 *
 * @param {"button" | "link"} [props.tag="button"]
 * Determines whether the component renders a native button or a Next.js Link.
 *
 * @param {string} [props.href=""]
 * Navigation path used when `tag="link"`.
 *
 * @param {"xs" | "sm" | "md" | "lg" | "xl"} [props.size="lg"]
 * Controls button padding and font size.
 *
 * @param {boolean} [props.loading=false]
 * Displays loading state and disables interactions.
 *
 * @param {boolean} [props.fullWidth=false]
 * Makes the button take the full width of its parent.
 *
 * @param {boolean} [props.center=true]
 * Centers the button horizontally using a wrapper div.
 *
 * @param {boolean} [props.isRounded=false]
 * Applies fully rounded borders when enabled.
 *
 * @param {boolean} [props.disabled=false]
 * Disables button interaction.
 *
 * @param {(event: React.MouseEvent<HTMLButtonElement>) => void} [props.onClick]
 * Callback fired when the button is clicked.
 *
 * @param {"button" | "submit" | "reset"} [props.type="button"]
 * Native button type attribute.
 *
 * @param {string} [props.className]
 * Additional custom Tailwind or CSS classes.
 *
 * @returns {JSX.Element}
 * A customizable button or link component.
 */

const Button = ({
  children,
  variant = "primary",
  tag = "button",
  href = "",
  size = "lg",
  disabled = false,
  loading = false,
  fullWidth = false,
  onClick,
  type = "button",
  className,
  center = true,
  isRounded = false,
  ...props
}: ButtonProps) => {
  const baseClasses =
    "inline-flex items-center justify-center font-medium focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "ds-bg-primary text-white capitalize focus:ring-blue-500 cursor-pointer hover:opacity-95",
    orange:
      "ds-bg-orange text-white capitalize focus:ring-blue-500 cursor-pointer hover:opacity-95",
    secondary:
      "border-2 border-skill text-white capitalize hover:opacity-95 cursor-pointer",
    ghost: "ds-text-primary capitalize cursor-pointer",
    outline1:
      "border-2 ds-text-alt  capitalize focus:ring-primary-500 cursor-pointer",
    outline2:
      "border-2 ds-text-alt ds-text-two capitalize focus:ring-primary-500 cursor-pointer",
    white:
      "ds-bg text-primary capitalize focus:ring-blue-500 cursor-pointer hover:opacity-95",
    red: "border-2 text-red-500  capitalize focus:ring-primary-500 cursor-pointer",
    blue: "ds-action-blue-icon capitalize cursor-pointer",
    outline3:
      "border-2 ds-text-alt   capitalize border-[#00B7C1] cursor-pointer",
  };

  const sizes = {
    xs: "text-[10px]",
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-[8px] text-[16px]",
    lg: "px-6 py-3 text-[20px]",
    xl: "px-18 py-4 text-lg",
  };

  return (
    <div className={center ? "flex justify-center" : undefined}>
      {tag === "link" ? (
        <Link
          href={href}
          className={cn(
            baseClasses,
            variants[variant],
            sizes[size],
            fullWidth && "w-full",
            isRounded ? "rounded-full" : "rounded-md",
            className,
            center ? "text-center" : "",
          )}
        >
          {children}
        </Link>
      ) : (
        <button
          type={type}
          disabled={disabled || loading}
          onClick={onClick}
          {...props}
          className={cn(
            baseClasses,
            variants[variant],
            sizes[size],
            fullWidth && "w-full",
            isRounded ? "rounded-full" : "rounded-md",
            className,
          )}
        >
          {children}
        </button>
      )}
    </div>
  );
};

export default Button;
