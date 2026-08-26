import { LabelHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface FormLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
}

export default function FormLabel({
  children,
  className,
  ...rest
}: FormLabelProps) {
  return (
    <label {...rest} className={cn("text-sm ds-text-secondary", className)}>
      {children}
    </label>
  );
}
