interface Props {
  checked: boolean;
  label: string;
  onChange: () => void;
}

export default function ExportCheckbox({ checked, label, onChange }: Props) {
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <input type="checkbox" checked={checked} onChange={onChange} />

      <span>{label}</span>
    </label>
  );
}
