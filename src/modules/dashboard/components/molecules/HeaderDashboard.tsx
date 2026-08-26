import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Icon from "@/shared/components/atoms/Icon";
import Button from "@/shared/components/atoms/Button";
import { Eye, Pencil, ExternalLink } from "@/assets/icons/icons";
import { useTranslations } from "next-intl";
import Link from "next/link";

interface Props {
  text: string;
  title: string;
  isBtn: boolean;
  selectedSurveyId?: string;
}

export default function HeaderDashboard({
  text,
  title,
  isBtn = false,
  selectedSurveyId,
}: Props) {
  const t = useTranslations();
  return (
    <div className="my-5">
      <div className="flex flex-col md:flex-row justify-between">
        <div className="mb-4">
          <Title size="lg">{t(title)}</Title>
          <Text className="mt-2">{t(text)}</Text>
        </div>

        {isBtn && (
          <div className="flex gap-5">
            <Link
              href={`/dashboard/surveys/${selectedSurveyId}/preview`}
              className="block"
            >
              <Button
                size="sm"
                className="h-12 gap-2 ds-text-secondary"
                variant="white"
              >
                <Icon IconComponent={Eye} size={20} color="secondary" />
                {t("dashboard.addQuestion.preview")}
              </Button>
            </Link>

            <Link
              href={`/dashboard/surveys/${selectedSurveyId}/editSurvey`}
              className="block"
            >
              <Button
                size="sm"
                className="h-12 gap-2 ds-text-secondary"
                variant="white"
                color="secondary"
              >
                <Icon IconComponent={Pencil} size={20} color="secondary" />
                {t("dashboard.addQuestion.edit")}
              </Button>
            </Link>

            <Link
              href={`/dashboard/surveys/${selectedSurveyId}/addQuestion`}
              className="block"
            >
              <Button size="sm" className="h-12 gap-2">
                <Icon IconComponent={ExternalLink} size={20} color="white" />
                {t("dashboard.addQuestion.openBuilder")}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
