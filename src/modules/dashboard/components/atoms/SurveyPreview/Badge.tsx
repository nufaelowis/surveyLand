import { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function Badge({ children, className }: Props) {
  return (
    <span
      className={cn(
        "rounded-md ds-bg-primary-300 px-2 py-1 text-xs font-medium text-cyan-600",
        className,
      )}
    >
      {children}
    </span>
  );
}
