import React from "react";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Input from "@/shared/components/atoms/Input";

export default function InputBlock({
  label,
  description,
  placeholder,
  type,
  name,
  value,
  onChange,
}: {
  label: string;
  description: string;
  placeholder: string;
  type: "text" | "textarea" | "date";
  name: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  let input = (
    <Input
      type="text"
      placeholder={placeholder}
      name={name}
      value={value}
      onChange={onChange}
      width="w-full"
    />
  );
  if (type == "textarea") {
    input = (
      <Input
        type="textarea"
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
        width="w-full"
      />
    );
  } else if (type == "date") {
    input = (
      <Input
        type="date"
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
        className="w-74!"
      />
    );
  }
  return (
    <div className="flex flex-col gap-2">
      <Title size="sm">{label}</Title>
      <Text size="xs" className="pb-1">
        {description}
      </Text>
      {input}
    </div>
  );
}
