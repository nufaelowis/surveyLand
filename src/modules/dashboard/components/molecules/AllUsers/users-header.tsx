import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
interface UsersHeaderProps {
  title: string;
  subtitle: string;
}

export default function UsersHeader({ title, subtitle }: UsersHeaderProps) {
  return (
    <div className="my-7">
      <Title size="lg" className="my-5">
        {title}
      </Title>
      <Text className="my-2">{subtitle}</Text>
    </div>
  );
}
