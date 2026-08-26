"use client";
import SurveyOverview from "./SurveyOverview";
import HeaderDashboard from "@/modules/dashboard/components/molecules/HeaderDashboard";
import { useSurveyDetails } from "@/modules/dashboard/hooks/useSurveyDetils";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import QuestionCard from "./QuestionCard";
import Button from "@/shared/components/atoms/Button";
import { Clock9, Calendar, ClipboardList } from "@/assets/icons/icons";
import Icon from "@/shared/components/atoms/Icon";
import { useTranslations } from "next-intl";

interface Props {
  surveyId: string;
}

export default function SurveyPreview({ surveyId }: Props) {
  const { survey, isLoading, isError } = useSurveyDetails(surveyId);
  const t= useTranslations("dashboard.surveyPreview");
  if (isError) {
    return <div>Loading...</div>;
  }
  if (isLoading) {
    return <div>Error Loading Survey</div>;
  }
  const questions = survey?.questions ?? [];
  const totalQuestions = questions.length;
  const mcqQuestions = questions.filter((q) => q.type === "mcq").length;
  const textAreaQuestions = questions.filter(
    (q) => q.type === "textarea",
  ).length;
  const lastUpdated = survey?.updatedAt ?? "";
  

  const formattedDeadline = survey?.deadline
    ? new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Africa/Cairo",
      })
        .format(new Date(survey?.deadline))
    : "";
    const formattedUpdate = lastUpdated
    ? new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Africa/Cairo",
      })
        .format(new Date(lastUpdated))
    : "";
    const formattedCreate = survey?.createdAt
    ? new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Africa/Cairo",
      })
        .format(new Date(survey?.createdAt))
    : "";
    const requiredCount = survey?.questions
    ?.filter((question) => question.isRequired === true)
        .length;

  return (
    <div className="p-2 sm:p-4">
      <HeaderDashboard
        title="dashboard.surveyPreview.title"
        text="dashboard.surveyPreview.text"
        isBtn={true}
        selectedSurveyId={survey?.id}
      />

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Questions */}
        <div className="flex-1 min-w-0 space-y-0 ds-bg p-4 sm:p-5 rounded-lg relative z-10">
          <div className="absolute top-0 left-0 h-3 w-full -translate-y-1/2 rounded-full bg-cyan-500" />
          <div className="relative z-10 flex h-14 w-14 sm:h-17 sm:w-17 mx-auto -top-[8%] items-center justify-center rounded-full bg-cyan-100">
            <div>
              <Icon IconComponent={ClipboardList} size={30} color="alt" />
            </div>
          </div>
          <div>
            <Title
              center={true}
              className="mb-4 font-semibold text-lg sm:text-xl">
              {survey?.title}
            </Title>
            <Text center={true} className="mb-3">
              {survey?.description}
            </Text>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-4">
              <Button size="sm" variant="outline2">
                <Icon
                  IconComponent={Calendar}
                  className="mx-2"
                  color="disabled"
                />
                {t("deadline")} {" "} {formattedDeadline}
              </Button>
              <Button size="sm" variant="outline2">
                <Icon
                  IconComponent={Clock9}
                  className="mx-2"
                  color="disabled"
                />
               {t("createdAt")} : {formattedCreate}
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            {questions.map((question, index) => (
              <QuestionCard
                key={question.qid}
                index={index + 1}
                question={question.questionText}
                type={question.type}
                options={question.choices}
              />
            ))}
          </div>
        </div>

        <div className="w-full lg:w-auto">
          <SurveyOverview
            totalQuestions={totalQuestions ?? 0}
            mcqQuestions={mcqQuestions ?? 0}
            textAreaQuestions={textAreaQuestions ?? 0}
            LastUpdated={formattedUpdate}
            requiredQuestions={requiredCount ?? 0}
          />
        </div>
      </div>
    </div>
  );
}
