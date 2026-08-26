import Icon from "@/shared/components/atoms/Icon";
import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}
export default function SearchInput({
  value,
  onChange,
  placeholder,
}: SearchInputProps) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 border ds-border-gray ds-bg rounded-xl">
      <Icon IconComponent={Search} size={24} color="secondary" />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="outline-none bg-transparent ds-text-primary text-sm"
      />
    </div>
  );
}
