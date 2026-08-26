import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";

interface AdminColumnsTitleProps {
  firstCol: string;
  secondCol: string;
  thirdCol: string;
  fourthCol: string;
  widths: {
    w1: string;
    w2: string;
    w3: string;
    w4: string;
  };
}

export default function AdminColumnsTitle({
  firstCol,
  secondCol,
  thirdCol,
  fourthCol,
  widths,
}: AdminColumnsTitleProps) {
  const t=useTranslations();
  return (
    <div className="flex items-center w-full py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <div className="flex items-center gap-3" style={{width:widths.w1}}>
        <Text size="xs" variant="secondary" center={false}>
          {t(firstCol)}
        </Text>
      </div>
      <div className="flex justify-center" style={{width:widths.w2}}>
        <Text size="xs" variant="secondary" center={false}>
          {t(secondCol)}
        </Text>
      </div>
      <div className="flex justify-center" style={{width:widths.w3}}>
        <Text size="xs" variant="secondary" center={false}>
          {t(thirdCol)}
        </Text>
      </div>
      <div className="flex justify-end mr-2" style={{width:widths.w4}}>
        <Text size="xs" variant="secondary" center={false}>
          {t(fourthCol)}
        </Text>
      </div>
    </div>
  );
}
