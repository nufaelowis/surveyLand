import ExportCheckbox from "../atoms/ExportCheckbox";

interface Props {
  title: string;
  checked: boolean;
  onChange: () => void;
}

export default function ExportSettingsItem({
  title,
  checked,
  onChange,
}: Props) {
  return (
    <div className="py-3 border-b ds-border">
      <ExportCheckbox checked={checked} label={title} onChange={onChange} />
    </div>
  );
}
