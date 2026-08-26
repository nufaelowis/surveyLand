"use client";

import { useTranslations } from "next-intl";
import FilterTab from "../atoms/FilterTab";

interface FilterTabGroupProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const FILTER_VALUES = ["all", "draft", "published", "closed"] as const;

export default function FilterTabGroup({
  activeFilter,
  onFilterChange,
}: FilterTabGroupProps) {
  const t = useTranslations("surveys.header");

  return (
    <div className="flex items-center gap-2 border-2 border-gray-200 dark:border-gray-700 ds-bg rounded-lg p-1">
      {FILTER_VALUES.map((filter, index) => (
        <div key={filter} className="flex items-center">
          {index !== 0 && (
            <div
              className={`w-px h-4 bg-gray-200 dark:bg-gray-700 transition-opacity duration-200 ${
                filter === activeFilter ||
                FILTER_VALUES[index - 1] === activeFilter
                  ? "opacity-0"
                  : "opacity-100"
              }`}
            />
          )}
          <FilterTab
            label={t(filter)}
            isActive={filter === activeFilter}
            onClick={() => onFilterChange(filter)}
          />
        </div>
      ))}
    </div>
  );
}
