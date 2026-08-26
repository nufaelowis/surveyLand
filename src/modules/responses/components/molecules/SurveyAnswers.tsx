"use client";

import { useTranslations } from "next-intl";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { Info } from "lucide-react";
import AnswerField from "../atoms/AnswerField";

interface Question {
  qid: string;
  questionText: string;
  type: string;
  choices: null | string[];
  isRequired: boolean;
}

interface Props {
  questions: Question[];
  answers: Record<string, string>;
}

export default function SurveyAnswers({ questions, answers }: Props) {
  const t = useTranslations("updateResponse");

  return (
    <div className="flex flex-col gap-5 ds-bg p-4 rounded-xl border ds-border-gray">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Info size={18} className="ds-text-alt" />
        <Title size="sm" variant="primary">
          {t("surveyAnswers")}
        </Title>
      </div>

      {/* Questions */}
      {questions.map((question, index) => (
        <div key={question.qid} className="flex flex-col gap-3">
          {/* Question Header */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-md ds-bg-primary flex items-center justify-center">
              <Text size="sm" variant="basic">
                {index + 1}
              </Text>
            </div>
            <Text size="sm" variant="dark">
              {question.questionText}
              {question.isRequired && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </Text>
          </div>

          {/* Answer Field */}
          <AnswerField
            question={question}
            value={answers[question.qid] ?? ""}
            // onChange={(value) => onChange(question.qid, value)}
          />
        </div>
      ))}
    </div>
  );
}
