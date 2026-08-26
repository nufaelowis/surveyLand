import Card2Content from "@/shared/components/molecules/Card2Content";
import CardTitle from "@/shared/components/molecules/CardTitle";
export default function SectionCard2() {
  return (
    <div className="flex flex-col gap-3 ds-container">
      <CardTitle namespace="homePage.secondSection.header" />
      <Card2Content />
    </div>
  );
}
