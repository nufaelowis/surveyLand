"use client";
import Button from "@/shared/components/atoms/Button";
import { useGetQuestionsBySurveyId } from "../../hooks/useGetQuestionsBySurveyId";
import Text from "@/shared/components/atoms/Text";
import { useCreatePublishLink } from "../../hooks/useCreatePublishLink";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import { useState } from "react";
import { useTranslations } from "next-intl";

interface Prop {
  surveyId: string;
}
interface QuestionObject {
  qid: string;
  questionText: string;
  type: string;
  choices: null | string[];
  isRequired: boolean;
}
export default function AllCommentBoxQuestionsOfSurvey({ surveyId }: Prop) {
  const { data, isPending } = useGetQuestionsBySurveyId({ surveyId });
  const { mutate, isPending: isPendingPublish } = useCreatePublishLink();
  const [published, setPublished] = useState(false);
  const t=useTranslations();
  if (isPending) return "Loading...";
  if (!data) return "No Questions";
  const CommentQuestions = data.data.filter(
    (question: QuestionObject) => question.type === "textarea",
  );
  const handlePublish = () => {
    mutate(
      { surveyId },
      {
        onSuccess: () => {
          successAlert(t("dashboard.CommentQuestionsPreview.publishSucceeded"));
          setPublished(true);
        },
        onError: () => {
          errorAlert(t("dashboard.CommentQuestionsPreview.publishFailed"));
        },
      },
    );
  };
  return (
    <div className="flex flex-col gap-4">
      {/* Comment Box Questions */}
      <div className="flex flex-col gap-3">
        {CommentQuestions.map((question) => {
          return (
            <div key={question.qid} className="flex flex-col items-center">
              <div className="w-[80%] flex flex-col gap-3">
                <Text size="sm" variant="secondary" className="normal-case">
                  {question.questionText}
                </Text>
                <div className="rounded-lg ds-border-gray h-25" />
              </div>
            </div>
          );
        })}
      </div>
      {/*Buutons*/}
      <div className="flex flex-row justify-center">
        <div className="w-[80%] flex flex-col lg:flex-row gap-5">
          <Button variant="primary" size="lg" className="w-50 h-13">
            {t("dashboard.CommentQuestionsPreview.done")}
          </Button>
          <Button
            onClick={handlePublish}
            disabled={isPendingPublish || published}
            variant="orange"
            size="lg"
            className="w-50 h-13"
          >
           {t("dashboard.CommentQuestionsPreview.send")}
          </Button>
        </div>
      </div>
    </div>
  );
}
