import { cn } from "@/lib/utils";
import Text from "../atoms/Text";
import Title from "../atoms/Title";

export interface SmallBoxProps {
  value: string | number;
  label: string;
  className?: string;
}

export const SmallBox: React.FC<SmallBoxProps> = ({
  value,
  label,
  className = "",
}) => {
  return (
    <div
      className={cn(
        "inline-flex flex-col items-center justify-center ds-bg ds-rounded-xl gap-1 px-13.5 py-8 transition-shadow duration-300 hover:shadow-xl cursor-pointer",
        className,
      )}>
      <Title
        size="md"
        variant="dark"
        center={false}
        className="p-0 font-semibold normal-case">
        {value}
      </Title>
      <Text
        size="sm"
        variant="dark"
        center={false}
        className="p-0 font-bold uppercase tracking-widest">
        {label}
      </Text>
    </div>
  );
};

export default SmallBox;
