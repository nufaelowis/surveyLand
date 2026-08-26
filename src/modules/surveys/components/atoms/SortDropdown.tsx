import Icon from "@/shared/components/atoms/Icon";
import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";

interface SortDropdownProps {
  value: string;
  onChange: (value: string) => void;
}
export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  const t=useTranslations("surveys.header");
  return (
    <div className="relative flex items-center gap-2 px-3 py-2 border ds-border-gray ds-bg rounded-xl cursor-pointer">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 opacity-0 cursor-pointer">
        <option value="newest">{t("newest")}</option>
        <option value="oldest">{t("oldest")}</option>
      </select>
      <span className="ds-text-primary text-sm">
        {value === "newest" ?  t("newest") : t("oldest")}
      </span>
      <Icon IconComponent={ChevronDown} size={24} color="secondary" />
    </div>
  );
}
