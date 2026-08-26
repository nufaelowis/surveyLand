import TextLink from "../atoms/TextLink";
import Text from "../atoms/Text";
interface TopCardProps {
  sectionDescription: React.ReactNode;
  textLink?: {
    label: React.ReactNode;
    href: string;
  };
}
export default function TopCard({
  sectionDescription,
  textLink,
}: TopCardProps) {
  return (
    <>
      <div className="flex items-center justify-between">
        <Text>{sectionDescription}</Text>
        {textLink && <TextLink href={textLink.href}>{textLink.label}</TextLink>}
      </div>
    </>
  );
}
