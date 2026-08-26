"use client";

import Image from "next/image";
import {
  FileText,
  LuTimer,
  MdPersonOutline,
  Calendar,
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  PiTelegramLogo,
} from "@/assets/icons/icons";
import { DeadlineIcon } from "@/assets/images/images";
import { useGetQuestionsUsePublicLink } from "../../hooks/useGetQuestionsUsePublicLink";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Input from "@/shared/components/atoms/Input";
import Line from "@/shared/components/atoms/Line";
import Button from "@/shared/components/atoms/Button";
import { useState } from "react";
import { useCreateResponseUsePublicLink } from "../../hooks/useCreateResponseUsePublicLink";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import { useTranslations } from "next-intl";

interface Prop {
  link: string;
}
interface ResponseData {
  respondentEmail: string;
  respondentName: string;
  answers: {
    [questionId: string]: string;
  };
}

export default function ResponseForm({ link }: Prop) {
  const t = useTranslations();
  const { data: SurveyData, isPending: isPendingSurvey } =
    useGetQuestionsUsePublicLink({ link });
  const [responsedata, setResponseData] = useState<ResponseData>({
    respondentEmail: "",
    respondentName: "",
    answers: {},
  });
  const RequiredQuestions =
    SurveyData?.questions.filter((question) => question.isRequired === true) ??
    [];

  const AllRequiredAnswered = RequiredQuestions.every((question) => {
    const answer = responsedata.answers[question.qid];
    return answer !== undefined && answer?.trim() !== "";
  });

  const { mutate: mutateResponse, isPending: isPendingMutate } =
    useCreateResponseUsePublicLink();
  const handleChangeRespondentInfo = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setResponseData({
      ...responsedata,
      [e.target.name]: e.target.value,
    });
  };
  const handleAnswerChange = (qid: string, value: string) => {
    setResponseData((prev) => ({
      ...prev,
      answers: { ...prev.answers, [qid]: value },
    }));
  };
  const handleSubmitResponse = () => {
    const dataToSend = {
      ...responsedata,
      respondentName: responsedata.respondentName.trim(),
      respondentEmail: responsedata.respondentEmail.trim(),
      answers: Object.fromEntries(
        Object.entries(responsedata.answers).map(([qid, answer]) => [
          qid,
          answer.trim(),
        ]),
      ),
    };
    mutateResponse(
      { link, responsedata: dataToSend },
      {
        onSuccess: () => {
          successAlert(t("createResponse.responseSucceeded"));
          setResponseData({
            respondentEmail: "",
            respondentName: "",
            answers: {},
          });
        },
        onError: () => {
          errorAlert(t("createResponse.responseFailed"));
        },
      },
    );
  };
  return (
    <>
      {isPendingSurvey ? (
        t("createResponse.loading")
      ) : !SurveyData ? (
        t("createResponse.surveyNotFound")
      ) : (
        <div className="flex flex-col gap-10 p-3 lg:pb-20 ds-container">
          <div className="ds-bg rounded-md flex flex-col gap-4 p-5 ">
            {SurveyData.cover ? (
              <Image
                src={SurveyData.cover}
                alt={t("createResponse.surveyImage")}
                width={1200}
                height={348}
                className="w-full h-87 rounded-md"
              />
            ) : (
              <FileText className="w-full h-87 text-gray-300 dark:text-gray-600" />
            )}
            <Title size="lg" variant="primary" className="font-medium">
              {SurveyData.title}
            </Title>
            <div className="flex flex-col gap-3">
              <Text size="lg" variant="secondary" className="normal-case">
                {SurveyData.description}
              </Text>
              <div className="flex flex-row gap-5">
                <div className="flex flex-row items-center gap-2">
                  <Image
                    src={DeadlineIcon}
                    alt={t("createResponse.deadlineIcon")}
                    width={16}
                    height={16}
                  />
                  <Text size="xs" variant="secondary" className="normal-case">
                    {t("createResponse.deadline")}{" "}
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
                <div className="w-px h-8 bg-gray-500" />
                <div className="flex flex-row items-center gap-2">
                  <LuTimer className="w-5 h-5 text-gray-500" />
                  <Text size="xs" variant="secondary" className="normal-case">
                    {t("createResponse.duration")}
                  </Text>
                </div>
              </div>
            </div>
          </div>
          {/* Respondent Information */}
          <div className="ds-bg rounded-md flex flex-col gap-5 p-5">
            <div className="flex flex-row items-center gap-3">
              <MdPersonOutline className="ds-text-alt w-6 h-6" />
              <Text
                size="md"
                variant="dark"
                className="normal-case font-medium"
              >
                {t("createResponse.information")}
              </Text>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                {/* Full Name */}
                <div className="flex flex-col gap-2 w-full">
                  <Title size="sm" variant="primary" className="font-medium">
                    {t("createResponse.name")}
                    <span className="text-red-500"> *</span>
                  </Title>
                  <Input
                    name="respondentName"
                    value={responsedata.respondentName}
                    onChange={handleChangeRespondentInfo}
                    placeholder={t("createResponse.enterName")}
                    className="ds-border-gray text-sm h-10"
                  />
                </div>
                {/* Email Address */}
                <div className="flex flex-col gap-2 w-full">
                  <Title size="sm" variant="primary" className="font-medium">
                    {t("createResponse.email")}
                    <span className="text-red-500"> *</span>
                  </Title>
                  <Input
                    name="respondentEmail"
                    value={responsedata.respondentEmail}
                    onChange={handleChangeRespondentInfo}
                    placeholder={t("createResponse.enterEmail")}
                    className="ds-border-gray text-sm h-10"
                  />
                </div>
              </div>
              <Text
                size="sm"
                variant="secondary"
                className="normal-case font-medium"
              >
                {t("createResponse.informationKept")}
              </Text>
            </div>
          </div>
          {/* Survey Form & Button */}
          <div className="flex flex-col gap-0">
            {/* Survey Form */}
            <div className="ds-bg rounded-t-md flex flex-col gap-5 p-5">
              <div className="flex flex-row gap-2">
                <Calendar className="w-5 h-5 ds-text-alt" />
                <Title size="sm" variant="primary" className="font-medium">
                  {t("createResponse.surveyQuestions")}
                </Title>
              </div>
              <div className="flex flex-col gap-4">
                {SurveyData.questions.length === 0
                  ? "This Survey Has No Questions"
                  : SurveyData.questions.map((question, index) => (
                      <div key={question.qid} className="flex flex-col gap-4">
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
                                    responsedata.answers[question.qid] ?? ""
                                  }
                                  onChange={(e) =>
                                    handleAnswerChange(
                                      question.qid,
                                      e.target.value,
                                    )
                                  }
                                  placeholder={t("createResponse.writeAnswer")}
                                  className="w-full h-20 ds-border-gray p-2 rounded-md text-xs outline-none"
                                />
                              ) : (
                                <div className="flex flex-col gap-2">
                                  {question.choices?.map((choice, index) => (
                                    <div
                                      key={index}
                                      className="flex flex-row gap-1"
                                    >
                                      <input
                                        type="radio"
                                        name={question.qid}
                                        value={choice}
                                        checked={
                                          responsedata.answers[question.qid] ===
                                          choice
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
                                  ))}
                                </div>
                              )}
                            </div>
                            {/* Required Or Not */}
                            {question.isRequired === true ? (
                              <div className="ds-bg-primary-900 w-22 lg:w-18 h-5 rounded-md ds-text-alt text-xs flex flex-row justify-center items-center">
                                <IoCheckmarkCircleOutline className="shrink-0" />{" "}
                                {t("createResponse.required")}
                              </div>
                            ) : (
                              <div className="ds-bg-primary-900 w-32 lg:w-25 h-5 rounded-md ds-text-alt text-xs flex flex-row justify-center items-center">
                                <IoCloseCircleOutline className="shrink-0" />{" "}
                                {t("createResponse.notRequired")}
                              </div>
                            )}
                          </div>
                        </div>
                        <Line variant="disabled" className="mt-0" />
                      </div>
                    ))}
              </div>
            </div>

            {/* Button */}
            <div className="ds-border-gray rounded-b-md p-3 flex flex-col lg:flex-row items-center lg:justify-between gap-3 lg:gap-0">
              <div className="flex flex-row gap-2">
                <div className="ds-bg rounded-md p-3 flex flex-row items-center gap-2">
                  <Calendar className="w-5 h-5 ds-text-alt" />
                  <div className="flex flex-col items-center gap-2">
                    <Text size="xs" variant="dark" className="font-medium">
                      {t("createResponse.totalQuestions")}
                    </Text>
                    <Text
                      size="xs"
                      variant="dark"
                      className="ds-text-alt font-medium"
                    >
                      {SurveyData.questions.length}
                    </Text>
                  </div>
                </div>
                <div className="ds-bg rounded-md p-3 flex flex-row items-center gap-2">
                  <FileText className="w-5 h-5 text-yellow-800" />
                  <div className="flex flex-col items-center gap-2">
                    <Text size="xs" variant="dark" className="font-medium">
                      {t("createResponse.required")}
                    </Text>
                    <Text
                      size="xs"
                      variant="dark"
                      className="text-yellow-800 font-medium"
                    >
                      {
                        SurveyData.questions.filter(
                          (question) => question.isRequired === true,
                        ).length
                      }
                    </Text>
                  </div>
                </div>
              </div>
              <Button
                onClick={handleSubmitResponse}
                disabled={
                  responsedata.respondentName.trim() === "" ||
                  responsedata.respondentEmail.trim() === "" ||
                  !AllRequiredAnswered
                }
                size="sm"
                variant="primary"
                className="w-52 lg:w-59 h-11"
              >
                {isPendingMutate ? (
                  t("createResponse.submitting")
                ) : (
                  <span className="flex flex-row items-center gap-2">
                    <PiTelegramLogo className="w-6 h-6 ds-text-white" />
                    <Text size="sm" variant="basic" className="font-medium">
                      {t("createResponse.submitResponse")}
                    </Text>
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
