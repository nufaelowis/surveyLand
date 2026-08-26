"use client";
import Text from "@/shared/components/atoms/Text";
import { useGetResponseById } from "../../hooks/useGetResponseById";
import Title from "@/shared/components/atoms/Title";
import Input from "@/shared/components/atoms/Input";
import {
  MdPersonOutline,
  Calendar,
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  HiOutlineInformationCircle,
  PiTelegramLogo,
} from "@/assets/icons/icons";
import { useGetAllQuestions } from "@/modules/dashboard/surveys/hooks/useGetAllQuestions";
import Line from "@/shared/components/atoms/Line";
import Button from "@/shared/components/atoms/Button";
import { useEffect, useState } from "react";
import { useUpdateResponse } from "../../hooks/useUpdateResponse";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import { useTranslations } from "next-intl";
interface Prop {
  responseId: string;
}
export default function UpdateResponseBody({ responseId }: Prop) {
  const t = useTranslations();
  const { data: ResponseData, isPending: isPendingResponse } =
    useGetResponseById({ responseId });
  const surveyId = ResponseData?.data.surveyId;
  const { data: QuestionsData, isPending: isPendingQuestions } =
    useGetAllQuestions({ surveyId });
  const { mutate: mutateUpdate, isPending: isPendingMutate } =
    useUpdateResponse();
  const date = ResponseData?.data.submittedAt;
  const formattedDate = date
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
  const answersCount = ResponseData?.data.answers
    ? Object.entries(ResponseData.data.answers).filter(([key, value]) => {
        if (!value) return false;

        const question = QuestionsData?.data.find(
          (question) => question.qid === key,
        );

        if (!question) return false;

        if (question.type === "mcq") {
          return question.choices?.includes(value) ?? false;
        }

        return true;
      }).length
    : 0;

  const requiredCount = QuestionsData?.data
    ? QuestionsData?.data.filter((question) => question.isRequired === true)
        .length
    : 0;
  const info = {
    [t("updateResponse.responseId")]: ResponseData?.data.id,
    [t("updateResponse.surveyId")]: ResponseData?.data.surveyId,
    [t("updateResponse.submittedAt")]: formattedDate,
    [t("updateResponse.totalQuestions")]: QuestionsData?.data.length,
    [t("updateResponse.answered")]: answersCount,
    [t("updateResponse.required")]: requiredCount,
    [t("updateResponse.lastUpdated")]: formattedDate,
  };

  const [updatedForm, setUpdatedForm] = useState({
    surveyId: ResponseData?.data.surveyId ?? "",
    respondentName: ResponseData?.data.respondentName ?? "",
    respondentEmail: ResponseData?.data.respondentEmail ?? "",
    answers: ResponseData?.data.answers ?? {},
  });
  const AllAnswered = QuestionsData?.data.every((question) => {
    const answer = updatedForm.answers[question.qid];
    return answer !== undefined && answer?.trim() !== "";
  });
  const handleChangeRespondentInfo = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setUpdatedForm({ ...updatedForm, [e.target.name]: e.target.value });
  };
  const handleAnswerChange = (qid: string, value: string) => {
    setUpdatedForm((prev) => ({
      ...prev,
      answers: { ...prev.answers, [qid]: value },
    }));
  };
  const handleCancel = () => {
    setUpdatedForm({
      surveyId: ResponseData?.data.surveyId ?? "",
      respondentName: ResponseData?.data.respondentName ?? "",
      respondentEmail: ResponseData?.data.respondentEmail ?? "",
      answers: ResponseData?.data.answers ?? {},
    });
  };
  const handleUpdate = () => {
    const dataToSend = {
      ...updatedForm,
      respondentName: updatedForm.respondentName.trim(),
      respondentEmail: updatedForm.respondentEmail.trim(),
      answers: Object.fromEntries(
        Object.entries(updatedForm.answers).map(([qid, answer]) => [
          qid,
          answer?.trim() ?? null,
        ]),
      ),
    };
    mutateUpdate(
      { responseId, updatedData: dataToSend },
      {
        onSuccess: () => {
          successAlert(t("updateResponse.updateSucceeded"));
        },
        onError: () => {
          errorAlert(t("updateResponse.updateFailed"));
        },
      },
    );
  };
  useEffect(() => {
    if (ResponseData?.data) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUpdatedForm({
        surveyId: ResponseData?.data.surveyId ?? "",
        respondentName: ResponseData?.data.respondentName ?? "",
        respondentEmail: ResponseData?.data.respondentEmail ?? "",
        answers: ResponseData?.data.answers ?? {},
      });
    }
  }, [ResponseData?.data]);
  return (
    <>
      {isPendingResponse ? (
        t("updateResponse.loadingResponse")
      ) : !ResponseData ? (
        t("updateResponse.responseNotFound")
      ) : (
        <div className="flex flex-col gap-4">
          {/* Form & Information Of Response */}
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start w-full gap-5">
            {/* Left Side Update Response Form */}
            <div className="flex-2 flex flex-col gap-4">
              {/* Respondent Information */}
              <div className="ds-bg rounded-md flex flex-col gap-5 p-5">
                <div className="flex flex-row items-center gap-3">
                  <MdPersonOutline className="ds-text-alt w-6 h-6" />
                  <Text
                    size="md"
                    variant="dark"
                    className="normal-case font-medium"
                  >
                    {t("updateResponse.yourInfo")}
                  </Text>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                    {/* Full Name */}
                    <div className="flex flex-col gap-2 w-full">
                      <Title
                        size="sm"
                        variant="primary"
                        className="font-medium"
                      >
                        {t("updateResponse.respondentName")}
                        <span className="text-red-500"> *</span>
                      </Title>
                      <Input
                        name="respondentName"
                        value={updatedForm.respondentName}
                        onChange={handleChangeRespondentInfo}
                        placeholder={t("updateResponse.enterName")}
                        className="ds-border-gray text-sm h-10"
                      />
                    </div>
                    {/* Email Address */}
                    <div className="flex flex-col gap-2 w-full">
                      <Title
                        size="sm"
                        variant="primary"
                        className="font-medium"
                      >
                        {t("updateResponse.email")}
                        <span className="text-red-500"> *</span>
                      </Title>
                      <Input
                        name="respondentEmail"
                        value={updatedForm.respondentEmail}
                        onChange={handleChangeRespondentInfo}
                        placeholder={t("updateResponse.enterEmail")}
                        className="ds-border-gray text-sm h-10"
                      />
                    </div>
                  </div>
                  <Text
                    size="sm"
                    variant="secondary"
                    className="normal-case font-medium"
                  >
                    {t("updateResponse.infoKept")}
                  </Text>
                </div>
              </div>
              {/* Survey Form */}
              <div className="ds-bg rounded-md flex flex-col gap-5 p-5">
                <div className="flex flex-row gap-2">
                  <Calendar className="w-5 h-5 ds-text-alt" />
                  <Title size="sm" variant="primary" className="font-medium">
                    {t("updateResponse.surveyAnswers")}
                  </Title>
                </div>
                <div className="flex flex-col gap-4">
                  {isPendingQuestions
                    ? t("updateResponse.loadingQuestions")
                    : !QuestionsData
                      ? t("updateResponse.surveyNotFound")
                      : QuestionsData.data.length === 0
                        ? t("updateResponse.noQuestions")
                        : QuestionsData.data.map((question, index) => (
                            <div
                              key={question.qid}
                              className="flex flex-col gap-4"
                            >
                              <div className="flex flex-row gap-2">
                                {/* Number */}
                                <div className="ds-bg-primary text-white rounded-md w-7.5 h-7.5 flex justify-center items-center">
                                  {index + 1}
                                </div>
                                {/* Question & Required Or Not */}
                                <div className="w-full flex flex-row justify-between">
                                  {/* Question */}
                                  <div className="w-full flex flex-col gap-3">
                                    {/* Question Text */}
                                    <Title
                                      size="sm"
                                      variant="primary"
                                      className="normal-case font-medium"
                                    >
                                      {question.questionText}
                                    </Title>
                                    {/* Choices Or TextArea */}
                                    {question.type === "textarea" ? (
                                      <textarea
                                        value={
                                          updatedForm.answers[question.qid] ??
                                          ""
                                        }
                                        onChange={(e) =>
                                          handleAnswerChange(
                                            question.qid,
                                            e.target.value,
                                          )
                                        }
                                        placeholder={t(
                                          "updateResponse.writeAnswer",
                                        )}
                                        className="w-full h-20 ds-border-gray p-2 rounded-md text-xs outline-none"
                                      />
                                    ) : (
                                      <div className="flex flex-col gap-2">
                                        {question.choices?.map(
                                          (choice, index) => (
                                            <div
                                              key={index}
                                              className="flex flex-row gap-1"
                                            >
                                              <input
                                                type="radio"
                                                name={question.qid}
                                                value={choice}
                                                checked={
                                                  updatedForm.answers[
                                                    question.qid
                                                  ] === choice
                                                }
                                                onChange={(e) =>
                                                  handleAnswerChange(
                                                    question.qid,
                                                    e.target.value,
                                                  )
                                                }
                                              />
                                              <Text
                                                size="xs"
                                                variant="dark"
                                                className="normal-case"
                                              >
                                                {choice}
                                              </Text>
                                            </div>
                                          ),
                                        )}
                                      </div>
                                    )}
                                  </div>
                                  {/* Required Or Not */}
                                  {question.isRequired === true ? (
                                    <div className="ds-bg-primary-900 w-25 lg:w-20 h-5 rounded-md ds-text-alt text-xs flex flex-row justify-center items-center">
                                      <IoCheckmarkCircleOutline className="shrink-0" />{" "}
                                      {t("updateResponse.required")}
                                    </div>
                                  ) : (
                                    <div className="ds-bg-primary-900 w-35 lg:w-29 h-5 rounded-md ds-text-alt text-xs flex flex-row justify-center items-center">
                                      <IoCloseCircleOutline className="shrink-0" />{" "}
                                      {t("updateResponse.notRequired")}
                                    </div>
                                  )}
                                </div>
                              </div>
                              <Line variant="disabled" className="mt-0" />
                            </div>
                          ))}
                </div>
              </div>
            </div>
            {/* Right Side Response Information */}
            <div className="flex-1 flex flex-col gap-3">
              {/* Response Summary */}
              <div className="ds-bg rounded-md py-4 px-4 flex flex-col gap-4">
                {/* Title */}
                <div className="flex flex-row items-center gap-1 ">
                  <HiOutlineInformationCircle className="ds-text-alt w-5 h-5" />
                  <Text size="md" variant="dark" className="font-medium">
                    {t("updateResponse.responseSummary")}
                  </Text>
                </div>
                {/* Information */}
                <div className="flex flex-col gap-3">
                  {Object.entries(info).map(([key, value]) => (
                    <div key={key} className="flex flex-col gap-1.5">
                      <Title
                        size="sm"
                        variant="secondary"
                        className="font-medium"
                      >
                        {key}
                      </Title>
                      <Text size="xs" variant="dark" className="font-medium">
                        {value}
                      </Text>
                    </div>
                  ))}
                </div>
              </div>
              {/* Note */}
              <div className="ds-bg ds-border-secondary rounded-md py-2 px-3 ds-bg-simple-blue flex flex-col gap-2">
                <div className="flex flex-row items-center gap-1">
                  <HiOutlineInformationCircle className="ds-text-alt w-5 h-5" />
                  <Text size="xs" variant="dark" className="font-semibold">
                    {t("updateResponse.note")}
                  </Text>
                </div>
                <Text size="xs" variant="secondary" className="font-semibold">
                  {t("updateResponse.afterUpdate")}
                </Text>
              </div>
            </div>
          </div>
          {/* Buttons */}
          <div className="ds-bg rounded-md px-4 py-6 flex flex-col lg:flex-row justify-center lg:justify-between items-center gap-2">
            <Button
              onClick={handleCancel}
              variant="ghost"
              size="sm"
              className="ds-border-secondary w-25 h-9 font-bold"
            >
              {t("updateResponse.cancel")}
            </Button>
            <Button
              onClick={handleUpdate}
              disabled={
                updatedForm.respondentName.trim() === "" ||
                updatedForm.respondentEmail.trim() === "" ||
                !AllAnswered
              }
              size="sm"
              variant="primary"
              className="w-52 lg:w-59 h-9"
            >
              {isPendingMutate ? (
                t("updateResponse.updating")
              ) : (
                <span className="flex flex-row items-center gap-2">
                  <PiTelegramLogo className="w-6 h-6 text-white" />
                  <Text size="sm" variant="white" className="font-medium">
                    {t("updateResponse.updateResponse")}
                  </Text>
                </span>
              )}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
