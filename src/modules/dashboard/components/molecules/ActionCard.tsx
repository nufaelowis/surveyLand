import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";
import Link from "next/link";

interface ActionCardProps {
  label: string;
  icon: React.ElementType;
  bgClass: string;
  iconClass: string;
  href: string;
  description?: string;
}
export default function ActionCard({
  label,
  icon: Icon,
  bgClass,
  iconClass,
  href,
  description,
}: ActionCardProps) {
  const t = useTranslations();
  return (
    <Link
      href={href}
      className={`flex items-center gap-4 px-5 py-5 rounded-2xl transition-shadow ${bgClass}`}
    >
      <Icon size={28} className={`shrink-0 ${iconClass}`} />
      <div className="flex flex-col justify-center items-start">
        <Text
          size="sm"
          variant="dark"
          center={false}
          className="font-semibold whitespace-nowrap"
        >
          {t(label)}
        </Text>
        {description && (
          <Text
            size="xs"
            variant="secondary"
            center={true}
            className="font-normal"
          >
            {t(description)}
          </Text>
        )}
      </div>
    </Link>
  );
}
