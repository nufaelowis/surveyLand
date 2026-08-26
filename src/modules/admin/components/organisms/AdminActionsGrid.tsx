import Title from "@/shared/components/atoms/Title";
import { ADMIN_QUICK_ACTIONS } from "../../constants/admin.constants";
import ActionCard from "@/modules/dashboard/components/molecules/ActionCard";
import { useTranslations } from "next-intl";

export default function AdminActionsGrid() {
  const t = useTranslations("dashboard.stats");
  return (
    <div className="ds-bg p-6 rounded-2xl ds-shadow-sm flex flex-col gap-4">
      <Title size="sm" variant="dark" className="font-semibold capitalize">
        {t("quickActions")}
      </Title>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 w-full">
        {ADMIN_QUICK_ACTIONS.map((action) => (
          <ActionCard
            key={action.id}
            label={action.label}
            icon={action.icon}
            bgClass={action.bgClass}
            iconClass={action.iconClass}
            href={action.href}
            description={action.description}
          />
        ))}
      </div>
    </div>
  );
}