import { cn } from "@/lib/cn";
import StatusBadge from "../atoms/StatusBadge";
import { Survey } from "../../api/survey.api";

interface Props {
  status: Survey["status"];
  checked: boolean;
  onToggle: () => void;
}

export default function SurveyCheckbox({ status, checked, onToggle }: Props) {
  return (
    <div className="flex items-center gap-3 shrink-0">
      <button
        role="checkbox"
        aria-checked={checked}
        onClick={onToggle}
        className={cn(
          "w-5 h-5 rounded-[5px] border flex items-center justify-center transition-colors duration-150 shrink-0",
          checked
            ? "ds-bg-primary border-[var(--color-primary)]"
            : "border-[var(--color-text-secondary)]/40 ds-bg",
        )}>
        {checked && (
          <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
            <path
              d="M1 4L4 7L10 1"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      <StatusBadge status={status} />
    </div>
  );
}
