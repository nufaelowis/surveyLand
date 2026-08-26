"use client";
import SurveyDetails from "../../surveys/components/molecules/SurveyDetails";
import EditQuestionForm from "../molecules/EditQuestionForm";
import EditQuestionsList from "../molecules/EditQuestionsList";

interface Prop {
  surveyId: string;
  qid: string;
}
export default function EditQuestionsBody({ surveyId, qid }: Prop) {
  return (
    <div className="w-full flex flex-col gap-10 lg:flex-row lg:gap-12 lg:justify-between lg:items-start">
      {/* Left Side */}
      <div className="w-full flex flex-col gap-7.5">
        {/* Survey Details */}
        <SurveyDetails surveyId={surveyId} />
        {/* Questions List */}
        <EditQuestionsList surveyId={surveyId} />
      </div>
      {/* Question Form / Right Side */}
      <EditQuestionForm surveyId={surveyId} qid={qid} />
    </div>
  );
}
