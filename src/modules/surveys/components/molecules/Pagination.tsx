import { cn } from "@/lib/cn";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);


  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="p-2 rounded-xl border ds-border-gray ds-disabled cursor-pointer">
        <ChevronLeft size={16} className="ds-text-secondary" />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={cn(
            "w-9 h-9 rounded-xl border text-sm font-semibold cursor-pointer",
            page === currentPage
              ? "ds-border-primary ds-text-alt"
              : "ds-border-gray ds-text-primary",
          )}>
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="p-2 rounded-xl border ds-border-gray ds-disabled cursor-pointer">
        <ChevronRight size={16} className="ds-text-secondary" />
      </button>
    </div>
  );
}
