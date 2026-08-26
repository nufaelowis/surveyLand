import Text from "@/shared/components/atoms/Text";

interface CountLabelProps {
  count?: number;
  label: string;
}

export default function CountLabel({ count, label }: CountLabelProps) {
  return (
    <div className="flex flex-col gap-1 shrink-0">
      <Text size="xs" variant="dark" center={false} className="font-semibold text-center">
        {count}
      </Text>
      <Text
        size="xs"
        variant="secondary"
        center={true}
        className="font-semibold">
        {label}
      </Text>
    </div>
  );
}
