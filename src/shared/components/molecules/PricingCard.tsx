import Title from "../atoms/Title";
import Text from "../atoms/Text";
import Button from "../atoms/Button";
import { ReactNode } from "react";

export interface Props {
  children?: ReactNode;
  title?: string;
  price?: string;
  responses?: string;
  btnname?: string;
  highlighted?: boolean;
}

function splitPrice(price: string) {
  const match = price.match(/^(\$?\d[\d,]*\$?)\s*(.*)$/);
  if (!match || !match[1]) return null;
  return { amount: match[1], rest: match[2] };
}
export default function PricingCard({
  title = "Basic",
  price = "Free forever",
  responses = "100 responses",
  btnname = "Get Started",
  highlighted = false,
}: Props) {
  const parsedPrice = splitPrice(price);
  const textColor = highlighted ? "!text-[var(--color-text-on-highlight)]" : "";
  const mutedTextColor = highlighted
    ? "!text-[var(--color-text-on-highlight)]"
    : "";

  return (
    <div
      className={`w-56 ds-rounded-lg py-12 px-6 ds-shadow-lg flex flex-col justify-between items-center cursor-pointer
      transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl
      ${highlighted ? "h-88 ds-bg-card-highlight" : "h-78 ds-bg-card hover:ds-bg-card-highlight"}`}
    >
      <div className="w-38 flex flex-col items-center gap-11">
        <Title size="md" center={true} className={textColor}>
          {title}
        </Title>

        <div className="w-38 flex flex-col items-center gap-2 text-center">
          {parsedPrice ? (
            <div className="flex items-baseline justify-center gap-1.5">
              <Text
                size="xl"
                className={`ds-font-bold leading-none ${textColor}`}
              >
                {parsedPrice.amount}
              </Text>
              {parsedPrice.rest && (
                <Text size="sm" className={mutedTextColor}>
                  {parsedPrice.rest}
                </Text>
              )}
            </div>
          ) : (
            <Text size="md" className={textColor}>
              {price}
            </Text>
          )}

          <Text size="md" className={mutedTextColor}>
            {responses}
          </Text>
        </div>
      </div>

      <Button
        size="md"
        variant="primary"
        className="!ds-bg-primary-200 h-10 w-43.5 rounded-full transition-transform duration-300 hover:scale-[1.03] active:scale-95"
      >
        {btnname}
      </Button>
    </div>
  );
}
