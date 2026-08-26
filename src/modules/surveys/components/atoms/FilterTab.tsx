interface FilterTabProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export default function FilterTab({ label, isActive, onClick }: FilterTabProps) {
  return (
    <button
      onClick={(e) => {
        e.currentTarget.blur();
        onClick();
      }}
      className={`
        px-4 py-1.5 rounded-md text-sm font-medium cursor-pointer
        transition-all duration-200 ease-in-out
        ${isActive
          ? "ds-outline-primary ds-text-alt"
          : "text-gray-400 hover:text-gray-600"
        }
      `}>
      {label}
    </button>
  );
}