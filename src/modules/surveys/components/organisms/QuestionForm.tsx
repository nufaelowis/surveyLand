"use client";

import { Pencil, Trash2, MoreVertical, CircleCheck } from "lucide-react";

interface QuestionCardProps {
  index: number;
  questionText: string;
  type: "mcq" | "text";
  choices?: string[];
  isRequired: boolean;
}

const typeLabels: Record<QuestionCardProps["type"], string> = {
  mcq: "Multiple Choice",
  text: "Text Input",
};

export default function QuestionForm() {
  const questions: QuestionCardProps[] = [
    {
      index: 1,
      questionText: "What's your favorite language?",
      type: "mcq",
      choices: ["JavaScript", "Python", "Go"],
      isRequired: true,
    },
    {
      index: 2,
      questionText: "Tell us about your experience with the training.",
      type: "text",
      isRequired: true,
    },
    {
      index: 3,
      questionText: "ما مدى رضاك عن المحتوى؟",
      type: "mcq",
      choices: ["ممتاز", "جيد", "ضعيف"],
      isRequired: true,
    },
  ];

  return (
    <div className="space-y-4">
      {questions.map((question) => (
        <div
          key={question.index}
          className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex flex-col gap-5 sm:flex-row sm:justify-between">
            {/* Left Side */}
            <div className="flex flex-1 gap-4">
              {/* Number */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-cyan-500 font-bold text-white">
                {question.index}
              </div>

              {/* Question */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <h2
                    dir="auto"
                    className="text-lg font-semibold text-gray-900">
                    {question.questionText}
                  </h2>
                  <button
                    type="button"
                    aria-label="More options"
                    className="shrink-0 rounded-md p-1 text-gray-400 opacity-0 transition-opacity hover:bg-gray-100 hover:text-gray-600 group-hover:opacity-100">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>

                {question.type === "mcq" ? (
                  <div className="mt-4 space-y-2.5">
                    {question.choices?.map((choice, choiceIndex) => {
                      const id = `q${question.index}-c${choiceIndex}`;
                      return (
                        <label
                          key={id}
                          htmlFor={id}
                          dir="auto"
                          className="flex cursor-not-allowed items-center gap-2.5 text-sm text-gray-700">
                          <input
                            id={id}
                            type="radio"
                            name={`question-${question.index}`}
                            disabled
                            className="h-4 w-4 accent-cyan-500 disabled:opacity-60"
                          />
                          <span>{choice}</span>
                        </label>
                      );
                    })}
                  </div>
                ) : (
                  <textarea
                    disabled
                    dir="auto"
                    placeholder="Write your answer here..."
                    className="mt-4 h-24 w-full resize-none rounded-lg border border-gray-300 bg-gray-50 p-3 text-sm text-gray-500 placeholder:text-gray-400"
                  />
                )}

                {question.isRequired && (
                  <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-600">
                    <CircleCheck className="h-3.5 w-3.5" />
                    Required
                  </span>
                )}
              </div>
            </div>

            {/* Right Side */}
            <div className="flex flex-row items-center justify-between gap-3 sm:flex-col sm:items-end sm:justify-between">
              <span className="whitespace-nowrap rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
                {typeLabels[question.type]}
              </span>

              <div className="flex gap-2">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3.5 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50">
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>

                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3.5 py-2 text-sm text-red-500 transition-colors hover:bg-red-50">
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
