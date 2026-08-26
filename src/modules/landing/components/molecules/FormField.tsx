"use client";

import Text from "@/shared/components/atoms/Text";

interface FormFieldProps {
  label: string;
  placeholder: string;
  type?: "text" | "email" | "textarea";
  rows?: number;
}

const inputClasses =
  "w-full ds-bg ds-border-gray ds-rounded-md px-4 py-3 ds-text-primary placeholder:ds-text-disabled focus:outline-none focus:ds-outline-primary transition-shadow";

export default function FormField({
  label,
  placeholder,
  type = "text",
  rows = 5,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <Text size="sm" variant="dark" className="font-semibold p-0">
        {label}
      </Text>
      {type === "textarea" ? (
        <textarea
          placeholder={placeholder}
          rows={rows}
          className={`${inputClasses} resize-none`}
        />
      ) : (
        <input type={type} placeholder={placeholder} className={inputClasses} />
      )}
    </div>
  );
}
