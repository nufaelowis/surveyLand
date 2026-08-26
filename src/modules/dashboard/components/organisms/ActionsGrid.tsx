import Title from "@/shared/components/atoms/Title";
import { QUICK_ACTIONS } from "../../constants/dashboard.constants";
import ActionCard from "../molecules/ActionCard";
import { useTranslations } from "next-intl";

export default function ActionsGrid() {
  const t = useTranslations("dashboard.stats");
  return (
    <div className="ds-bg p-6 rounded-2xl ds-shadow-sm flex flex-col min-h-80.5">
      <Title size="sm" variant="dark" className="font-semibold capitalize">
        {t("overviewTitle")}
      </Title>
      <div className="flex-1 flex items-center">
        <div className="grid grid-cols-2 gap-4 w-full">
          {QUICK_ACTIONS.map((action) => (
            <ActionCard
              key={action.id}
              label={action.label}
              icon={action.icon}
              bgClass={action.bgClass}
              iconClass={action.iconClass}
              href={action.href}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
