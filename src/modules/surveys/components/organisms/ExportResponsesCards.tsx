import { ExportRow } from "@/modules/surveys/api/exportApi";
import ExportResponseCard from "../molecules/ExportResponseCard";

interface Props {
  rows: ExportRow[];
}

export default function ExportResponsesCards({
  rows,
}: Props) {
  return (
    <div className="space-y-4">
      {rows.map((row, index) => (
        <ExportResponseCard
          key={row.id}
          row={row}
          index={index}
        />
      ))}
    </div>
  );
}