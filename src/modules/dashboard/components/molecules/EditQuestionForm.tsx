"use client";
import { FaListUl, FiMinusCircle, GoPlusCircle } from "@/assets/icons/icons";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import Title from "@/shared/components/atoms/Title";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import { useState } from "react";
import Input from "@/shared/components/atoms/Input";
import { useTranslations } from "next-intl";
import { useGetAllQuestions } from "../../surveys/hooks/useGetAllQuestions";
import { useUpdateQuestion } from "../../surveys/hooks/useUpdateQuestion";

interface Prop {
  surveyId: string;
  qid: string;
}
export default function QuestionForm({ surveyId, qid }: Prop) {
  const t = useTranslations();
  const [questionType, setQuestionType] = useState("mcq");
  const [textareaForm, setTextareaForm] = useState({
    questionText: "",
    type: "textarea",
    isRequired: true,
  });
  const [mcqForm, setMcqForm] = useState({
    questionText: "",
    type: "mcq",
    choices: ["", "", ""],
    isRequired: true,
  });
  const { data } = useGetAllQuestions({ surveyId });
  const questionIndex = data?.data.findIndex(
    (question) => question.qid === qid,
  );
  const { mutate: mutateUpdate, isPending } = useUpdateQuestion();
  const handleUpdate = () => {
    if (questionType === "mcq") {
      mutateUpdate(
        { surveyId, qid, payload: mcqForm },
        {
          onSuccess: () => {
            successAlert("Question Is Updated Successfully");
          },
          onError: () => {
            errorAlert("Question Is Failed To Update");
          },
        },
      );
    } else {
      mutateUpdate(
        { surveyId, qid, payload: textareaForm },
        {
          onSuccess: () => {
            successAlert(t("dashboard.editQuestion.updateSucceeded"));
          },
          onError: () => {
            errorAlert(t("dashboard.editQuestion.updateFailed"));
          },
        },
      );
    }
  };
  const handleCancel = () => {
    if (questionType === "mcq") {
      setMcqForm({
        questionText: "",
        type: "mcq",
        choices: ["", "", ""],
        isRequired: true,
      });
    } else {
      setTextareaForm({ questionText: "", type: "textarea", isRequired: true });
    }
  };
  return (
    <>
      <div className="ds-bg ds-border-gray rounded-md px-3 py-4">
        <div className="flex flex-col gap-5">
          {/* Title */}
          <Title
            size="md"
            variant="primary"
            className="normal-case font-medium"
          >
            {t("dashboard.editQuestion.editQuestion")}
          </Title>

          <Text
            size="sm"
            variant="alt"
            className="p-2 normal-case font-medium ds-bg-primary-900 w-fit rounded-md"
          >
            {t("dashboard.editQuestion.editQuestion")} #
            {questionIndex !== undefined && questionIndex !== -1
              ? questionIndex + 1
              : 0}
          </Text>

          {/* Select Question */}
          <div className="flex flex-col items-start gap-2">
            <Text
              size="xs"
              variant="secondary"
              className="p-1 normal-case font-medium"
            >
              {t("dashboard.addQuestion.selectType")}
            </Text>

            <div className="flex flex-row gap-2">
              {/* MCQ Question */}
              <div
                onClick={() => setQuestionType("mcq")}
                className={`ds-bg rounded-md w-40 h-31 flex flex-col gap-2 justify-center items-center cursor-pointer ${questionType === "mcq" ? "ds-border-md" : "ds-border-gray"}`}
              >
                <div
                  className={`rounded-full p-2 ${questionType === "mcq" ? "ds-border-md" : "ds-border-gray"}`}
                >
                  <FaListUl
                    className={`w-7 h-7 shrink-0 ${questionType === "mcq" ? "ds-text-alt" : "ds-text-disabled"}`}
                  />
                </div>
                <div className="flex flex-col gap-1 justify-center items-center">
                  <Text
                    size="xs"
                    variant="dark"
                    className="normal-case font-medium"
                  >
                    {t("dashboard.addQuestion.multipleChoice")}
                  </Text>
                  <Text
                    size="xs"
                    variant="secondary"
                    className="normal-case font-medium"
                  >
                    {t("dashboard.addQuestion.mcq")}
                  </Text>
                </div>
              </div>
              {/* Textarea Question */}
              <div
                onClick={() => setQuestionType("textarea")}
                className={`ds-bg rounded-md w-40 h-31 flex flex-col gap-2 justify-center items-center cursor-pointer ${questionType === "textarea" ? "ds-border-md" : "ds-border-gray"}`}
              >
                <div
                  className={`rounded-full p-2 ${questionType === "textarea" ? "ds-border-md" : "ds-border-gray"}`}
                >
                  <FaListUl
                    className={`w-7 h-7 shrink-0 ${questionType === "textarea" ? "ds-text-alt" : "ds-text-disabled"}`}
                  />
                </div>
                <div className="flex flex-col gap-1 justify-center items-center">
                  <Text
                    size="xs"
                    variant="dark"
                    className="normal-case font-medium"
                  >
                    {t("dashboard.addQuestion.textarea")}
                  </Text>
                  <Text
                    size="xs"
                    variant="secondary"
                    className="normal-case font-medium"
                  >
                    {t("dashboard.addQuestion.longAnswer")}
                  </Text>
                </div>
              </div>
            </div>
          </div>
          {/* Configure Question */}
          <div className="flex flex-col items-start gap-2">
            <Text
              size="xs"
              variant="secondary"
              className="p-1 normal-case font-medium"
            >
              {t("dashboard.addQuestion.configureQuestion")}
            </Text>
            <div className="w-full flex flex-col gap-3">
              {/* Question Text */}
              <div className="w-full flex flex-col gap-2">
                <Title size="xs" variant="primary">
                  {t("dashboard.addQuestion.questionText")}
                </Title>
                <Input
                  value={
                    questionType === "mcq"
                      ? mcqForm.questionText
                      : textareaForm.questionText
                  }
                  onChange={(event) => {
                    if (questionType === "mcq") {
                      setMcqForm((prev) => ({
                        ...prev,
                        questionText: event.target.value,
                      }));
                    } else {
                      setTextareaForm((prev) => ({
                        ...prev,

                        questionText: event.target.value,
                      }));
                    }
                  }}
                  placeholder={t("dashboard.addQuestion.enterQuestion")}
                  className="ds-border-gray text-xs"
                />
              </div>
              {/* Choices */}
              {questionType == "mcq" && (
                <div className="flex flex-col gap-2">
                  <Title size="xs" variant="primary">
                    {t("dashboard.addQuestion.choices")}
                  </Title>
                  {mcqForm.choices.map((choice, index) => (
                    <div
                      key={index}
                      className="flex flex-row items-center gap-2"
                    >
                      <Input
                        value={choice}
                        onChange={(event) => {
                          const newChoices = [...mcqForm.choices];
                          newChoices[index] = event.target.value;

                          setMcqForm({
                            ...mcqForm,
                            choices: newChoices,
                          });
                        }}
                        placeholder={`${t("dashboard.addQuestion.choice")} ${index + 1}`}
                        className="ds-border-gray text-xs"
                      />
                      <div
                        onClick={() => {
                          setMcqForm((prevForm) => ({
                            ...prevForm,
                            choices: prevForm.choices.filter(
                              (_, i) => i !== index,
                            ),
                          }));
                        }}
                        className="ds-border-gray w-10 h-10 rounded-md flex justify-center items-center cursor-pointer"
                      >
                        <FiMinusCircle className="w-6 h-6 text-red-600" />
                      </div>
                    </div>
                  ))}
                  {/* Add Choice Button */}
                  <div
                    onClick={() => {
                      setMcqForm((prevForm) => ({
                        ...prevForm,
                        choices: [...prevForm.choices, ""],
                      }));
                    }}
                    className="inline-flex self-start flex-row items-center gap-2 pt-1 cursor-pointer"
                  >
                    <GoPlusCircle className="w-5 h-5 ds-text-alt" />
                    <Title size="sm" variant="alt" className="font-medium">
                      {t("dashboard.addQuestion.addChoice")}
                    </Title>
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* Is Required */}
          <div className="flex flex-row items-center gap-2">
            <input
              type="checkbox"
              checked={
                questionType === "mcq"
                  ? mcqForm.isRequired
                  : textareaForm.isRequired
              }
              onChange={(event) => {
                if (questionType === "mcq") {
                  setMcqForm((prev) => ({
                    ...prev,

                    isRequired: event.target.checked,
                  }));
                } else {
                  setTextareaForm((prev) => ({
                    ...prev,

                    isRequired: event.target.checked,
                  }));
                }
              }}
              className="w-4 h-4 accent-[#00b7c1]"
            />
            <label className="text-xs font-medium ds-text-alt">
              {t("dashboard.addQuestion.requiredQuestion")}
            </label>
          </div>
          <div className="flex flex-col gap-2">
            <Title size="sm" variant="dark">
              {t("dashboard.editQuestion.questionId")}
            </Title>
            <Text
              size="sm"
              variant="secondary"
              className="ds-border-gray rounded-md p-2"
            >
              {qid}
            </Text>
          </div>
          {/* Buttons */}
          <div className="w-full flex flex-col lg:flex-row gap-2">
            {/* Cancel Button */}
            <div className="w-full">
              <Button
                onClick={handleCancel}
                size="sm"
                variant="ghost"
                className="w-full h-10 font-medium cursor-pointer ds-border-gray"
              >
                {t("dashboard.editQuestion.cancel")}
              </Button>
            </div>

            {/* Update Button */}
            <div className="w-full">
              <Button
                onClick={handleUpdate}
                disabled={
                  questionType === "mcq"
                    ? mcqForm.questionText.trim() === "" ||
                      mcqForm.choices.length < 2 ||
                      mcqForm.choices.some((choice) => choice.trim() === "")
                    : textareaForm.questionText.trim() === ""
                }
                size="sm"
                variant="primary"
                className="w-full h-10 font-medium cursor-pointer"
              >
                {isPending
                  ? t("dashboard.editQuestion.updating")
                  : t("dashboard.editQuestion.updateQuestion")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
