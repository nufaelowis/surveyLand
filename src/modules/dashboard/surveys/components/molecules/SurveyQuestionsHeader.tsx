"use client";
import Button from "@/shared/components/atoms/Button";
import Text from "@/shared/components/atoms/Text";
import { Eye, PiTelegramLogo, TiPencil } from "@/assets/icons/icons";
import { useTranslations } from "next-intl";
import { useCreatePublishLink } from "../../hooks/useCreatePublishLink";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import Link from "next/link";

interface Prop {
  surveyId: string;
}
export default function SurveyQuestionsHeader({ surveyId }: Prop) {
  const t = useTranslations();
  const { mutate, isPending } = useCreatePublishLink();
  const handlePublish = () => {
    mutate(
      { surveyId },
      {
        onSuccess: (res) => {
          successAlert(
            `${t("dashboard.addQuestion.publishedSuccessfully")}  ${res.link}`,
          );
        },
        onError: () => {
          errorAlert(t("dashboard.addQuestion.publishedFailed"));
        },
      },
    );
  };
  return (
    <div className="flex flex-col gap-3 md:gap-0 md:flex-row md:justify-between">
      <div className="flex flex-col gap-2.5">
        <Text size="lg" variant="dark" className="font-semibold">
          {t("dashboard.addQuestion.mySurveys")}
        </Text>
        <Text size="sm" variant="secondary" className="font-medium normal-case">
          {t("dashboard.addQuestion.manageSurvey")}
        </Text>
      </div>
      <div className="flex flex-col lg:flex-row gap-3.5 items-start lg:items-center">
        <Link href={`/dashboard/surveys/${surveyId}/preview`}>
          <Button
            variant="secondary"
            className="w-31 h-8 ds-text-secondary text-sm"
          >
            <span className="flex flex-row justify-center items-center gap-1.5">
              <Eye className="ds-text-secondary w-4 h-4 shrink-0" />{" "}
              {t("dashboard.addQuestion.preview")}
            </span>
          </Button>
        </Link>
        <Button
          onClick={handlePublish}
          variant="secondary"
          className="w-31 h-8 ds-text-secondary text-sm"
        >
          {isPending ? (
            t("dashboard.addQuestion.loading")
          ) : (
            <span className="flex flex-row justify-center items-center gap-1.5">
              <TiPencil className="ds-text-secondary w-4 h-4 shrink-0" />
              {t("dashboard.addQuestion.publish")}
            </span>
          )}
        </Button>
        <Link href={`/dashboard/surveys/${surveyId}/addQuestion`}>
          <Button
            variant="primary"
            size="sm"
            className="w-31 h-8 whitespace-nowrap px-1"
          >
            <span className="flex flex-row items-center gap-1.5">
              <PiTelegramLogo className="w-5 h-5 shrink-0" />{" "}
              {t("dashboard.addQuestion.openBuilder")}
            </span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
