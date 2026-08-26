import Title from "../atoms/Title";
import Text from "../atoms/Text";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export default function PageHeader({
  title,
  subtitle,
  action,
}: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex flex-col mt-2">
        <Title size="lg" variant="dark" className="font-semibold mb-2 capitalize">
          {title}
        </Title>
        <Text size="md" variant="secondary" center={false}>
          {subtitle}
        </Text>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
