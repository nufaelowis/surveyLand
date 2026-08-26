import { MoreVertical } from "lucide-react";

interface DotsMenuProps {
  onClick?: () => void;
  className?: string;
}

export default function DotsMenu({ onClick }: DotsMenuProps) {
  return (
    <button
      onClick={onClick}
      className="p-2 rounded-full hover:ds-bg-form transition-colors">
      <MoreVertical size={24} className="ds-text-secondary cursor-pointer" />
    </button>
  );
}
