"use client";

import Button from "@/shared/components/atoms/Button";
import InputForm from "@/shared/components/atoms/Input";
import Title from "@/shared/components/atoms/Title";
import { FaPlus, RiDeleteBinFill } from "@/assets/icons/icons";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import { useUpdateQuestion } from "../../hooks/useUpdateQuestion";

interface Props {
  surveyId: string;
  qid: string;
}

interface QuestionForm {
  questionText: string;
  type: "mcq" | "text";
  choices: string[];
  isRequired: boolean;
}

export default function UpdateQuestionForm({ surveyId, qid }: Props) {
  const { mutate, isPending } = useUpdateQuestion();
  const t = useTranslations();
  const [form, setForm] = useState<QuestionForm>({
    questionText: "",
    type: "mcq",
    choices: ["", "", ""],
    isRequired: false,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutate(
      { surveyId, qid, payload: form },
      {
        onSuccess: () => {
          successAlert(t("dashboard.editQuestion.updatedSuccessfully"));
        },
        onError: () => {
          errorAlert(t("dashboard.editQuestion.failedToUpdate"));
        },
      },
    );
  };

  const handleChoiceChange = (index: number, value: string) => {
    const updatedChoices = [...form.choices];
    updatedChoices[index] = value;
    setForm({ ...form, choices: updatedChoices });
  };

  const handleAddChoice = () => {
    setForm({ ...form, choices: [...form.choices, ""] });
  };

  const handleRemoveChoice = (index: number) => {
    setForm({
      ...form,
      choices: form.choices.filter((_, i) => i !== index),
    });
  };

  return (
    <form
      dir="ltr"
      onSubmit={handleSubmit}
      className="w-[40%] ds-bg px-4 py-3 mt-4 rounded-xl text-left">
      <Title size="sm">{t("dashboard.editQuestion.title")}</Title>
  
      {/* Question type */}
      <Title size="sm" variant="secondary" className="mt-3">
        {t("dashboard.editQuestion.questionType")}
      </Title>
      <select
        dir="ltr"
        className="w-full p-1.5 text-sm rounded-md mt-1.5 ds-border-gray outline-none text-left"
        name="type"
        value={form.type}
        onChange={(e) =>
          setForm({
            ...form,
            type: e.target.value as QuestionForm["type"],
          })
        }>
        <option value="mcq">{t("dashboard.editQuestion.mcq")}</option>
        <option value="text">{t("dashboard.editQuestion.textQuestion")}</option>
      </select>

      {/* Question text */}
      <Title size="sm" variant="secondary" className="mt-3">
        {t("dashboard.editQuestion.questionText")}
      </Title>
      <textarea
        dir="ltr"
        className="w-full p-2.5 text-sm rounded-md mt-1.5 ds-border-gray outline-none resize-none text-left"
        rows={3}
        name="questionText"
        value={form.questionText}
        onChange={(e) => setForm({ ...form, questionText: e.target.value })}
        placeholder={t("dashboard.editQuestion.questionTextPlaceholder")}
      />

      {/* Choices — only relevant for MCQ */}
      {form.type === "mcq" && (
        <>
          <Title size="sm" className="mt-3">
            {t("dashboard.editQuestion.choices")}
          </Title>
          <div className="flex flex-col gap-1.5 mt-1.5">
            {form.choices.map((choice, index) => (
              <div key={index} dir="ltr" className="flex items-center gap-1.5">
                <InputForm
                  className="ds-text-secondary mb-0 text-sm text-left"
                  value={choice}
                  placeholder={t("dashboard.editQuestion.choicePlaceholder", {
                    number: index + 1,
                  })}
                  onChange={(e) => handleChoiceChange(index, e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => handleRemoveChoice(index)}
                  disabled={form.choices.length <= 2}
                  className="shrink-0 text-red-500 disabled:opacity-30 disabled:cursor-not-allowed"
                  aria-label={t("dashboard.editQuestion.removeChoice", {
                    number: index + 1,
                  })}>
                  <RiDeleteBinFill className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAddChoice}
            className="mt-3 flex items-center gap-1 text-sm ds-text-alt font-bold">
            <FaPlus className="w-2.5 h-2.5" />
            {t("dashboard.editQuestion.addChoice")}
          </button>
        </>
      )}

      {/* Required toggle */}
      <div dir="ltr" className="flex items-center justify-start gap-1.5 mt-3">
        <input
          id="isRequired"
          type="checkbox"
          name="isRequired"
          checked={form.isRequired}
          onChange={(e) => setForm({ ...form, isRequired: e.target.checked })}
          className="h-3.5 w-3.5 accent-cyan-500"
        />
        <label htmlFor="isRequired" className="text-sm">
          {t("dashboard.editQuestion.required")}
        </label>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="md"
        disabled={isPending}
        className="mt-3">
        {isPending
          ? t("dashboard.editQuestion.updating")
          : t("dashboard.editQuestion.updateQuestion")}
      </Button>
    </form>
  );
}
