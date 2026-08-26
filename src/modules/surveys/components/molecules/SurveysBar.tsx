import SearchInput from "../atoms/SearchInput";
import FilterTabGroup from "./FilterTabGroup";
import SortDropdown from "../atoms/SortDropdown";
import { useTranslations } from "next-intl";

interface SurveysBarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortOrder: string;
  onSortChange: (value: string) => void;
}
export default function SurveysBar({
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  sortOrder,
  onSortChange,
}: SurveysBarProps) {
  const t= useTranslations("surveys.header");
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between gap-2">
      <FilterTabGroup
        activeFilter={activeFilter}
        onFilterChange={onFilterChange}
      />
      <div className="flex items-center gap-3">
        <SearchInput
          value={searchQuery}
          onChange={onSearchChange}
          placeholder={t("search")}
        />
        <SortDropdown value={sortOrder} onChange={onSortChange} />
      </div>
    </div>
  );
}