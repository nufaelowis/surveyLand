"use client";

import { useState } from "react";

import SurveyDetails from "../molecules/SurveyDetails";
import QuestionsList from "../molecules/QuestionsList";
import QuestionForm from "../molecules/QuestionForm";
interface Prop {
  surveyId: string;
}
export default function QuestionsBody({ surveyId }: Prop) {
  const [showForm, setShowForm] = useState(true);

  return (
    <div className="w-full flex flex-col gap-10 lg:flex-row lg:gap-12 lg:justify-between lg:items-start">
      {/* Left Side */}
      <div className="w-full flex flex-col gap-7.5">
        {/* Survey Details */}
        <SurveyDetails surveyId={surveyId} />
        {/* Questions List */}
        <QuestionsList
          surveyId={surveyId}
          showForm={showForm}
          setShowForm={setShowForm}
        />
      </div>
      {/* Question Form / Right Side */}
      <QuestionForm
        surveyId={surveyId}
        showForm={showForm}
        setShowForm={setShowForm}
      />
    </div>
  );
}
