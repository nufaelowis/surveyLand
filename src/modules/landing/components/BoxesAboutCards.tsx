import BoxesAboutCard from "@/shared/components/molecules/BoxesAboutCard";
import { BoxesAboutData } from "@/shared/utils/BoxesAboutData";
export default function BoxesAboutCards() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-10 ">
      {BoxesAboutData.map((box) => (
        <BoxesAboutCard key={box.id} title={box.title} text={box.text} />
      ))}
    </div>
  );
}
