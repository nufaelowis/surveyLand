"use client";

import {
  FaPlus,
  BsThreeDotsVertical,
  GoCircle,
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  TiPencil,
  RiDeleteBinFill,
} from "@/assets/icons/icons";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import Button from "@/shared/components/atoms/Button";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import Spinner from "@/shared/components/atoms/Spinner";
import { useGetAllQuestions } from "../../surveys/hooks/useGetAllQuestions";
import { useDeleteQuestion } from "../../survey/hooks/useDeleteQuestion";
import { useRouter } from "next/navigation";

interface Props {
  surveyId: string;
}
export default function EditQuestionsList({ surveyId }: Props) {
  const { data: AllQuestions, isPending: isPendingQuestions } =
    useGetAllQuestions({ surveyId });
  const { mutate: mutateDelete } = useDeleteQuestion();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const t = useTranslations();
  const router = useRouter();

  const handleDelete = (questionId: string) => {
    setDeletingId(questionId);
    mutateDelete(
      { surveyId, questionId },
      {
        onSuccess: () => {
          successAlert(t("dashboard.addQuestion.deletedsuccessfully"));
        },
        onError: () => {
          errorAlert(t("dashboard.addQuestion.failedToDelete"));
        },
        onSettled: () => {
          setDeletingId(null);
        },
      },
    );
  };
  const handleAdd = () => {
    router.push(`/dashboard/surveys/${surveyId}/addQuestion`);
  };

  return (
    <div className="ds-bg ds-border-gray rounded-md flex flex-col gap-2.5 ps-4 pe-4 pt-3.5 pb-7">
      <div className="flex flex-row justify-between items-center">
        <Text size="md" variant="dark" className="font-semibold">
          {t("dashboard.addQuestion.questions")}
        </Text>
        <Button onClick={handleAdd} variant="primary" size="sm" className="h-9">
          <span className="flex flex-row justify-center items-center gap-1.5">
            <FaPlus className="w-3.5 h-3.5 shrink-0" />{" "}
            {t("dashboard.addQuestion.addQuestion")}
          </span>
        </Button>
      </div>
      {isPendingQuestions ? (
        t("dashboard.addQuestion.loadingQuestions")
      ) : !AllQuestions ? (
        t("dashboard.addQuestion.couldNotLoadQuestions")
      ) : AllQuestions.data.length === 0 ? (
        t("dashboard.addQuestion.noQuestions")
      ) : (
        <div className="flex flex-col gap-5">
          {AllQuestions.data.map((question, index) => (
            <div
              key={question.qid}
              className="ds-bg ds-border-gray rounded-md p-2 flex flex-row gap-2"
            >
              <div className="ds-bg-primary text-white rounded-md w-7.5 h-7.5 flex justify-center items-center">
                {index + 1}
              </div>
              <div className="w-full flex flex-col gap-2 p-1">
                <div className="flex flex-row justify-between">
                  <Title
                    size="sm"
                    variant="primary"
                    className="normal-case font-medium"
                  >
                    {question.questionText}
                  </Title>
                  <div className="flex flex-row justify-between items-center">
                    <div className="ds-bg-primary-900 ds-text-white w-13 h-5 rounded-md text-xs flex justify-center items-center">
                      {question.type}
                    </div>
                    <BsThreeDotsVertical />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  {question.type === "textarea" ? (
                    <textarea
                      placeholder={t("dashboard.addQuestion.writeAnswer")}
                      className="w-full h-29 ds-border-gray p-2 rounded-md text-xs outline-none"
                    />
                  ) : (
                    <div className="flex flex-col gap-1">
                      {question.choices?.map((choice, index) => (
                        <div key={index} className="flex flex-row gap-2.5">
                          <GoCircle />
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
                  <div className="flex flex-row justify-between items-center pt-1">
                    {question.isRequired === true ? (
                      <div className="ds-bg-primary-900 w-18 h-6 rounded-md ds-text-alt text-xs flex flex-row justify-center items-center">
                        <IoCheckmarkCircleOutline className="shrink-0" />{" "}
                        {t("dashboard.addQuestion.required")}
                      </div>
                    ) : (
                      <div className="ds-bg-primary-900 w-26 h-6 rounded-md ds-text-alt text-xs flex flex-row justify-center items-center">
                        <IoCloseCircleOutline className="shrink-0" />{" "}
                        {t("dashboard.addQuestion.notRequired")}
                      </div>
                    )}
                    {/* Buttons */}
                    <div className="flex flex-row gap-1">
                      <Link
                        href={`/dashboard/surveys/${surveyId}/editQuestion/${question.qid}`}
                      >
                        <Button
                          size="sm"
                          variant="secondary"
                          className="w-20 h-9"
                        >
                          <span className="flex flex-row justify-center items-center gap-1.5 ds-text-secondary">
                            <TiPencil className="w-5 h-5 shrink-0" />{" "}
                            {t("dashboard.addQuestion.edit")}
                          </span>
                        </Button>
                      </Link>
                      <Button
                        onClick={() => handleDelete(question.qid)}
                        size="sm"
                        variant="secondary"
                        className="w-20 h-9 text-red-600"
                      >
                        {deletingId === question.qid ? (
                          <Spinner className="w-4 h-4 text-red-600" />
                        ) : (
                          <span className="flex flex-row justify-center items-center gap-1.5 text-red-600">
                            <RiDeleteBinFill className="w-4 h-4 shrink-0" />{" "}
                            {t("dashboard.addQuestion.delete")}
                          </span>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
