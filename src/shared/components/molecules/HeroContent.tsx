import Title from "../atoms/Title";
import CTAButtons from "./CTAButtons";
import Text from "../atoms/Text";
import { cn } from "@/lib/cn";
interface Props {
  title: React.ReactNode;
  text: string;
  textB1: string;
  textB2: string;
  className?: string;
}
export const HeroContent = ({
  title,
  text,
  textB1,
  textB2,
  className,
}: Props) => {
  return (
    <div className={cn("flex flex-col gap-4 md:gap-6 lg:gap-8", className)}>
      <Title
        variant="dark"
        className="p-0 capitalize font-bold leading-snug text-2xl sm:text-3xl md:text-4xl lg:text-5xl w-full max-w-150">
        {title}
      </Title>
      <Text
        size="lg"
        center={false}
        className="w-full max-w-110 text-base sm:text-lg">
        {text}
      </Text>
      <CTAButtons textB1={textB1} textB2={textB2} />
    </div>
  );
};
