"use client";

import { useGetProfile } from "@/modules/profile/hooks/useGetProfile";
import Button from "@/shared/components/atoms/Button";
import PageHeader from "@/shared/components/molecules/PageHeader";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function DashboardHeader() {
  const t = useTranslations("dashboard.header");
  const Router = useRouter();
  const { data } = useGetProfile();
  return (
    <PageHeader
      title={t("title")}
      subtitle={t("welcome", { name: data?.name ?? "User" })}
      action={
        <Button
          variant="primary"
          size="md"
          center={false}
          className="w-15 h-20 lg:w-50 lg:h-12"
          onClick={() => Router.push("/dashboard/create")}>
          + {t("createSurvey")}
        </Button>
      }
    />
  );
}
