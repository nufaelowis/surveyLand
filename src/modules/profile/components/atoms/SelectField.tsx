import { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: string[];
}

export default function SelectField({
  options,
  className,
  ...rest
}: SelectFieldProps) {
  return (
    <select
      {...rest}
      className={cn(
        "w-full h-12 ds-bg-form border-none rounded-md px-4 ds-text-secondary appearance-none cursor-pointer outline-none",
        className,
      )}>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}
