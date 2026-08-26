"use client";

import { useSurveyDetails } from "../../hooks/useSurveyDetils";
import Images from "@/shared/components/atoms/Images";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { useRouter } from "next/navigation";
import Button from "@/shared/components/atoms/Button";
import { usePublishSurvey } from "../../hooks/usePublishSurvey";
import {
  Calendar,
  ClipboardList,
  Clock9,
  Link as LinkIcon,
  Eye,
  Pencil,
  Trash,
} from "@/assets/icons/icons";
import Icon from "@/shared/components/atoms/Icon";
import HeaderDashboard from "../molecules/HeaderDashboard";
import ActionButton from "../molecules/ActionButton";
import InfoRow from "@/shared/components/molecules/InfoRow";
import QuestionStatBox from "@/shared/components/molecules/QuestionStatBox";
import QuestionTypeBadge from "@/shared/components/atoms/QuestionTypeBadge";
import StatusBadge from "@/modules/surveys/components/atoms/StatusBadge"; // adjust to your real path
import Loading from "@/app/loading";
import { useDeleteSurveys } from "@/modules/surveys/hooks/useDeleteSurveys";
import { useAlerts } from "@/shared/hooks/useAlert";
import { useTranslations } from "next-intl";
import { Download } from "lucide-react";

interface Props {
  surveyId: string;
}

export default function SurveyDetails({ surveyId }: Props) {
  const { survey, isLoading, isError } = useSurveyDetails(surveyId);
  const { mutate, data, isPending } = usePublishSurvey();
  const { mutate: deleteSurvey, isPending: isDeleting } = useDeleteSurveys();
  const router = useRouter();
  const { successAlert, errorAlert, confirmAlert } = useAlerts();
  const t = useTranslations("dashboard.getSurvey");

  if (isLoading) return <Loading />;
  if (isError) return <div>Something went wrong</div>;
  if (!survey) return null;

  const publicLink = data?.link || survey.link;
  const mcqCount = survey.questions.filter((q) => q.type === "mcq").length;
  const textAreaCount = survey.questions.filter(
    (q) => q.type === "textarea",
  ).length;
  const recentQuestions = survey.questions.slice(0, 3);

  const handleDelete = async () => {
    const confirmed = await confirmAlert();
    if (!confirmed) return;

    deleteSurvey(surveyId, {
      onSuccess: () => {
        successAlert();
        router.push("/dashboard/surveys");
      },
      onError: () => {
        errorAlert();
      },
    });
  };

  const formatDate = (date?: string) =>
    date
      ? new Intl.DateTimeFormat("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
          timeZone: "Africa/Cairo",
        })
          .format(new Date(date))
          .replace(",", " -")
      : "";

  const formattedCreatedDate = formatDate(survey.createdAt);
  const formattedUpdatedDate = formatDate(survey.updatedAt);
  const formattedDeadlineDate = formatDate(survey.deadline);

  return (
    <div className="ds-container flex flex-col gap-5">
      <HeaderDashboard
        title="surveys.header.title"
        text="surveys.header.subtitle"
        isBtn={true}
        selectedSurveyId={survey.id}
      />

      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-3 w-full gap-8 p-5 ds-bg rounded-xl">
        <div className="col-span-1">
          {survey.cover ? (
            <Images
              src={survey.cover}
              alt={survey.title}
              width={500}
              height={500}
              className="object-cover rounded-xl aspect-square w-full"
              priority
            />
          ) : (
            <div className="w-full h-full min-h-60 flex items-center justify-center rounded-xl ds-bg-form">
              <Text size="sm" variant="secondary">
                No cover image
              </Text>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center gap-4 col-span-2">
          <div className="flex items-center gap-3">
            <StatusBadge status={survey.status} />
            <Button
              loading={isPending}
              onClick={() => mutate(surveyId)}
              size="sm">
              {t("publish")}
            </Button>
          </div>

          <div className="flex flex-col gap-2">
            <Title className="text-2xl font-bold">{survey.title}</Title>
            <Text variant="secondary" className="max-w-2xl">
              {survey.description}
            </Text>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-2">
            <div className="flex items-center gap-2">
              <Icon IconComponent={Calendar} size={16} color="secondary" />
              <Text size="sm" variant="secondary">
                {t("deadline")} {formattedDeadlineDate}
              </Text>
            </div>
            <div className="flex items-center gap-2">
              <Icon IconComponent={ClipboardList} size={16} color="secondary" />
              <Text size="sm" variant="secondary" className="whitespace-nowrap">
                {t("questions")} {survey.questions.length}
              </Text>
            </div>
          </div>
        </div>
      </div>

      {/* Detail grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Overview */}
        <div className="ds-bg p-5 rounded-xl">
          <Title size="sm" className="font-bold mb-3">
            {t("overview")}
          </Title>
          <div className="flex flex-col">
            <InfoRow icon={Clock9} label={t("surveyId")} value={survey.id} />
            <InfoRow
              icon={Clock9}
              label={t("status")}
              value={<StatusBadge status={survey.status} />}
            />
            <InfoRow
              icon={Clock9}
              label={t("createdAt")}
              value={formattedCreatedDate}
            />
            <InfoRow
              icon={Clock9}
              label={t("updatedAt")}
              value={formattedUpdatedDate}
            />
            <InfoRow
              icon={LinkIcon}
              label={t("link")}
              value={publicLink || t("notPublishedYet")}
            />
          </div>
        </div>

        {/* Questions */}
        <div className="ds-bg p-5 rounded-xl">
          <Title size="sm" className="font-bold mb-4">
            {t("questions")} ({survey.questions.length})
          </Title>

          <div className="flex gap-3 mb-5">
            <QuestionStatBox
              icon={ClipboardList}
              label={t("mcq")}
              count={mcqCount}
            />
            <QuestionStatBox
              icon={ClipboardList}
              label={t("textarea")}
              count={textAreaCount}
            />
          </div>

          <Text size="sm" className="font-semibold mb-2">
            {t("recent")}
          </Text>
          <div className="flex flex-col gap-2 mb-4">
            {recentQuestions.map((q, i) => (
              <div
                key={q.qid}
                className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg ds-bg-form">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md ds-bg-primary text-white text-xs font-medium">
                    {i + 1}
                  </div>
                  <Text size="sm" className="truncate">
                    {q.questionText}
                  </Text>
                </div>
                <QuestionTypeBadge type={q.type as "mcq" | "textarea"} />
              </div>
            ))}
          </div>

          <ActionButton
            icon={ClipboardList}
            label={t("addAQuestion")}
            href={`/dashboard/surveys/${surveyId}/addQuestion`}
          />
        </div>

        {/* Quick Actions */}
        <div className="ds-bg p-5 rounded-xl">
          <Title size="sm" className="font-bold mb-4">
            {t("quick")}
          </Title>
          <div className="flex flex-col gap-2">
            <ActionButton
              icon={Pencil}
              label={t("edit")}
              href={`/dashboard/surveys/${surveyId}/editSurvey`}
            />
            <ActionButton
              icon={Eye}
              label={t("preview")}
              href={`/dashboard/surveys/${surveyId}/preview`}
            />
            <ActionButton
              icon={Download}
              label={t("Export")}
              href={`/dashboard/surveys/${surveyId}/export`}
            />
            <ActionButton
              icon={Trash}
              label={t("delete")}
              variant="red"
              iconColor="red"
              onClick={handleDelete}
              loading={isDeleting}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
