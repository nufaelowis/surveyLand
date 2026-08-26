"use client";
import Button from "@/shared/components/atoms/Button";
import Input from "@/shared/components/atoms/Input";
import Text from "@/shared/components/atoms/Text";
import Image from "next/image";
import { useAddFirstQuestion } from "../../hooks/useAddFirstQuestion";
import { useDeleteQuestion } from "../../hooks/useDeleteQuestion";
import { arrowdown, PlusIcon } from "@/assets/images/images";
import { useState } from "react";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

interface Prop {
  surveyId: string;
}

export default function AddCommentQuestion({ surveyId }: Prop) {
  const { mutate: mutateAdd, isPending: isPendingAdd } = useAddFirstQuestion();
  const { mutate: mutateDelete, isPending: isPendingDelete } =
    useDeleteQuestion();
  const [questionId, setQuestionId] = useState<string | null>(null);
  const [payload, setPayload] = useState({
    questions: [{ questionText: "", type: "textarea", isRequired: true }],
  });
  const questionText = payload.questions[0].questionText.trim();
  const isQuestionSaved = !!questionId;
  const isQuestionEmpty = !questionText;
  const router = useRouter();
  const t = useTranslations();

  const handleCreate = () => {
    mutateAdd(
      { surveyId, payload },
      {
        onSuccess: (res) => {
          const qid = res.data.questions[0].qid;
          setQuestionId(qid);
          localStorage.setItem("questionId", qid);
          successAlert(
            t("dashboard.CommentBoxFirstQuestion.CreatingSucceeded"),
          );
        },
        onError: () => {
          errorAlert(t("dashboard.CommentBoxFirstQuestion.CreatingFailed"));
        },
      },
    );
  };
  const handleDelete = () => {
    const questionId = localStorage.getItem("questionId");
    if (!questionId) {
      errorAlert(t("dashboard.CommentBoxFirstQuestion.DeletingFailed"));
      return;
    }
    mutateDelete(
      { surveyId, questionId },
      {
        onSuccess: () => {
          setQuestionId(null);
          localStorage.removeItem("questionId");
          successAlert(
            t("dashboard.CommentBoxFirstQuestion.DeletingSucceeded"),
          );
        },
        onError: () => {
          errorAlert(t("dashboard.CommentBoxFirstQuestion.DeletingFailed"));
        },
      },
    );
  };
  const handleNext = () => {
    router.push(`/survey/${surveyId}/AddSecondQuestionCommentBox`);
  };
  return (
    <div className="ds-bg flex flex-col gap-5">
      <div className="flex flex-row justify-center items-center py-3">
        <Text
          size="lg"
          variant="dark"
          className="p-1 lg:p-5 capitalize font-regular"
        >
          {t("dashboard.CommentBoxFirstQuestion.Q1")}
        </Text>
        <div className="ds-border-secondary flex flex-row justify-between w-full lg:w-[85%] h-10 ds-bg-form">
          <Input
            placeholder={t("dashboard.CommentBoxFirstQuestion.Placeholder")}
            value={payload.questions[0].questionText}
            onChange={(e) => {
              setPayload({
                ...payload,
                questions: [
                  { ...payload.questions[0], questionText: e.target.value },
                ],
              });
            }}
            className="mb-0 px-4 border-none"
          />
          <div className="flex flex-row items-center w-full lg:w-1/5 gap-5 px-6">
            <div className="h-full border" />
            <div className="flex flex-row items-center gap-2">
              <Text size="xs" variant="dark">
                {t("dashboard.CommentBoxFirstQuestion.Comment")}
              </Text>
              <Image src={arrowdown} alt="Arrow Down" className="w-6 h-6 " />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-5">
        <hr />
        <div className="flex flex-col gap-3 items-center lg:flex-row lg:justify-between px-1 lg:px-6 py-6">
          <Button
            onClick={handleNext}
            disabled={!isQuestionSaved}
            variant="orange"
            size="sm"
            className="font-bold w-47 h-9 flex flex-row gap-5"
          >
            <Image src={PlusIcon} alt="Plus Icon" className="w-3.5 h-3.5" />
            {t("dashboard.CommentBoxFirstQuestion.Next")}
          </Button>
          <div className="flex flex-row gap-2 lg:gap-5">
            <Button
              onClick={handleDelete}
              disabled={!isQuestionSaved || isPendingDelete}
              variant="outline1"
              size="md"
              className="w-22 h-9 ds-border-sm"
            >
              {t("dashboard.CommentBoxFirstQuestion.Cancel")}
            </Button>
            <Button
              onClick={handleCreate}
              disabled={isQuestionEmpty || isQuestionSaved || isPendingAdd}
              variant="primary"
              size="md"
              className="w-22 h-9"
            >
              {t("dashboard.CommentBoxFirstQuestion.Save")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
