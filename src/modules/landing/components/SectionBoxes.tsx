import Box from "@/shared/components/molecules/Box";
import { dataBoxes } from "../utils/data";

export default function SectionBoxes() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {dataBoxes.map((box) => (
        <Box key={box.id} title={box.title} text={box.text} />
      ))}
    </div>
  );
}
