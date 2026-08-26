"use client";
import {
  IoMdClose,
  FaListUl,
  FiMinusCircle,
  GoPlusCircle,
} from "@/assets/icons/icons";
import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import Title from "@/shared/components/atoms/Title";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import { useState } from "react";
import Input from "@/shared/components/atoms/Input";
import { useAddQuestion } from "../../hooks/useAddQuestion";
import { useTranslations } from "next-intl";

interface Props {
  surveyId: string;
  showForm: boolean;
  setShowForm: React.Dispatch<React.SetStateAction<boolean>>;
}
export default function QuestionForm({
  surveyId,
  showForm,
  setShowForm,
}: Props) {
  const { mutate: mutateAdd, isPending: isPendingAdd } = useAddQuestion();
  const [questionType, setQuestionType] = useState("mcq");
  const [textareaForm, setTextareaForm] = useState({
    questions: [{ questionText: "", type: "textarea", isRequired: true }],
  });
  const [mcqForm, setMcqForm] = useState({
    questions: [
      {
        questionText: "",
        type: "mcq",
        choices: ["", "", ""],
        isRequired: true,
      },
    ],
  });

  const handleAdd = () => {
    if (questionType === "mcq") {
      mutateAdd(
        { surveyId, questiondata: mcqForm },
        {
          onSuccess: () => {
            successAlert(t("dashboard.addQuestion.mcqAdded"));
            setMcqForm({
              questions: [
                {
                  questionText: "",
                  type: "mcq",
                  choices: ["", "", ""],
                  isRequired: true,
                },
              ],
            });
          },
          onError: () => {
            errorAlert(t("dashboard.addQuestion.mcqFailedToAdd"));
          },
        },
      );
    } else {
      mutateAdd(
        { surveyId, questiondata: textareaForm },
        {
          onSuccess: () => {
            successAlert(t("dashboard.addQuestion.textareaAdded"));
            setTextareaForm({
              questions: [
                { questionText: "", type: "textarea", isRequired: true },
              ],
            });
          },
          onError: () => {
            errorAlert(t("dashboard.addQuestion.textareaFailedToAdd"));
          },
        },
      );
    }
  };
  const t = useTranslations();
  return (
    <>
      {showForm && (
        <div className="ds-bg ds-border-gray rounded-md px-3 py-4">
          <div className="flex flex-col gap-5">
            {/* Title */}
            <div className="flex flex-row justify-between items-center">
              <Title
                size="sm"
                variant="primary"
                className="normal-case font-bold"
              >
                {t("dashboard.addQuestion.addQuestion")}
              </Title>
              <IoMdClose
                onClick={() => setShowForm(false)}
                className="cursor-pointer"
              />
            </div>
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
            <div className="flex flex-col gap-2">
              <Text
                size="xs"
                variant="secondary"
                className="p-1 normal-case font-medium"
              >
                {t("dashboard.addQuestion.configureQuestion")}
              </Text>
              <div className="flex flex-col gap-3">
                {/* Question Text */}
                <div className="flex flex-col gap-2">
                  <Title size="xs" variant="primary">
                    {t("dashboard.addQuestion.questionText")}
                  </Title>
                  <Input
                    value={
                      questionType === "mcq"
                        ? mcqForm.questions[0].questionText
                        : textareaForm.questions[0].questionText
                    }
                    onChange={(event) => {
                      if (questionType === "mcq") {
                        setMcqForm((prev) => ({
                          ...prev,
                          questions: [
                            {
                              ...prev.questions[0],
                              questionText: event.target.value,
                            },
                          ],
                        }));
                      } else {
                        setTextareaForm((prev) => ({
                          ...prev,
                          questions: [
                            {
                              ...prev.questions[0],
                              questionText: event.target.value,
                            },
                          ],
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
                    {mcqForm.questions[0].choices.map((choice, index) => (
                      <div
                        key={index}
                        className="flex flex-row items-center gap-2"
                      >
                        <Input
                          value={choice}
                          onChange={(event) => {
                            setMcqForm((prevForm) => ({
                              ...prevForm,
                              questions: prevForm.questions.map(
                                (question, questionIndex) =>
                                  questionIndex === 0
                                    ? {
                                        ...question,
                                        choices: question.choices.map(
                                          (oldChoice, choiceIndex) =>
                                            choiceIndex === index
                                              ? event.target.value
                                              : oldChoice,
                                        ),
                                      }
                                    : question,
                              ),
                            }));
                          }}
                          placeholder={`${t("dashboard.addQuestion.choice")} ${index + 1}`}
                          className="ds-border-gray text-xs"
                        />
                        <div
                          onClick={() => {
                            setMcqForm((prevForm) => ({
                              ...prevForm,
                              questions: prevForm.questions.map(
                                (question, questionIndex) =>
                                  questionIndex === 0
                                    ? {
                                        ...question,
                                        choices: question.choices.filter(
                                          (choice, choiceIndex) =>
                                            choiceIndex !== index,
                                        ),
                                      }
                                    : question,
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
                          questions: prevForm.questions.map(
                            (question, questionIndex) =>
                              questionIndex === 0
                                ? {
                                    ...question,
                                    choices: [...question.choices, ""],
                                  }
                                : question,
                          ),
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
                    ? mcqForm.questions[0].isRequired
                    : textareaForm.questions[0].isRequired
                }
                onChange={(event) => {
                  if (questionType === "mcq") {
                    setMcqForm((prev) => ({
                      ...prev,
                      questions: [
                        {
                          ...prev.questions[0],
                          isRequired: event.target.checked,
                        },
                      ],
                    }));
                  } else {
                    setTextareaForm((prev) => ({
                      ...prev,
                      questions: [
                        {
                          ...prev.questions[0],
                          isRequired: event.target.checked,
                        },
                      ],
                    }));
                  }
                }}
                className="w-4 h-4 accent-[#00b7c1]"
              />
              <label className="text-xs font-medium ds-text-alt">
                {t("dashboard.addQuestion.requiredQuestion")}
              </label>
            </div>
            {/* Button */}
            <Button
              onClick={handleAdd}
              disabled={
                questionType === "mcq"
                  ? mcqForm.questions[0].questionText.trim() === "" ||
                    mcqForm.questions[0].choices.length < 2 ||
                    mcqForm.questions[0].choices.some(
                      (choice) => choice.trim() === "",
                    )
                  : textareaForm.questions[0].questionText.trim() === ""
              }
              size="md"
              variant="primary"
              className="w-full h-10 font-bold cursor-pointer"
            >
              {isPendingAdd
                ? t("dashboard.addQuestion.loading")
                : t("dashboard.addQuestion.saveQuestion")}
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
