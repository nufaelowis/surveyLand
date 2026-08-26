import Button from "@/shared/components/atoms/Button";
import PageHeader from "@/shared/components/molecules/PageHeader";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

export default function SurveysHeader() {
  const t = useTranslations("surveys.header");
  const Router = useRouter();
  return (
    <PageHeader
      title={t("title")}
      subtitle={t("subtitle")}
      action={
        <Button
          variant="primary"
          size="md"
          center={false}
          onClick={() => Router.push("/dashboard/create")}>
          + {t("createSurvey")}
        </Button>
      }
    />
  );
}
