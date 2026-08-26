import {
  LastUpdatedIcon,
  QuestionsIcon,
  DeadlineIcon,
} from "@/assets/images/images";
import Image from "next/image";
import { useGetSurveyById } from "../../hooks/useGetSurveyById";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";

interface Prop {
  surveyId: string;
}

export default function SurveyDetails({ surveyId }: Prop) {
  const { data: SurveyData, isPending: isPendingSurvey } = useGetSurveyById({
    surveyId,
  });
  const t = useTranslations();
  return (
    <>
      {isPendingSurvey ? (
        t("dashboard.addQuestion.loadingDetails")
      ) : !SurveyData ? (
        t("dashboard.addQuestion.couldNotLoadDetails")
      ) : (
        <div className="w-full lg:w-6/7 ds-bg p-4 ds-border-gray rounded-md flex flex-row items-center gap-3">
          <div className="flex flex-row gap-0.5 lg:gap-2 items-center">
            <div className="flex flex-row gap-2 lg:gap-3 items-center">
              <Image
                src={DeadlineIcon}
                alt="Deadline Icon"
                className="w-4 lg:w-5 h-4 lg:h-5"
              />
              <div className="flex flex-col gap-px lg:gap-1">
                <Text size="xs" variant="disabled">
                  {t("dashboard.addQuestion.deadline")}
                </Text>
                <Text size="xs" variant="secondary">
                  {new Intl.DateTimeFormat("en-GB", {
                    timeZone: "Africa/Cairo",
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  }).format(new Date(SurveyData.deadline))}
                </Text>
              </div>
            </div>
          </div>
          <div className="w-px h-8 bg-gray-500" />
          <div className="flex flex-row gap-0.5 lg:gap-2 items-center">
            <div className="flex flex-row gap-1 lg:gap-2 items-center">
              <Image
                src={QuestionsIcon}
                alt="Questions Icon"
                className="w-4 lg:w-5 h-4 lg:h-5"
              />
              <div className="flex flex-col gap-px lg:gap-1">
                <Text size="xs" variant="disabled">
                  {t("dashboard.addQuestion.questions")}
                </Text>
                <Text size="xs" variant="secondary">
                  {SurveyData.questions.length}
                </Text>
              </div>
            </div>
          </div>
          <div className="w-px h-8 bg-gray-500" />
          <div className="flex flex-row gap-1 lg:gap-2 items-center">
            <Image
              src={LastUpdatedIcon}
              alt="Last Updated Icon"
              className="w-4 lg:w-5 h-4 lg:h-5"
            />
            <div className="flex flex-col gap-px lg:gap-1">
              <Text size="xs" variant="disabled">
                {t("dashboard.addQuestion.lastUpdated")}
              </Text>
              <Text size="xs" variant="secondary">
                {new Intl.DateTimeFormat("en-GB", {
                  timeZone: "Africa/Cairo",
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                  hour12: true,
                }).format(new Date(SurveyData.updatedAt))}
              </Text>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
