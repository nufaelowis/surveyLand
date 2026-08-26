import { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className }: Props) {
  return (
    <div className={cn("rounded-2xl border border-gray-200 ds-bg", className)}>
      {children}
    </div>
  );
}
