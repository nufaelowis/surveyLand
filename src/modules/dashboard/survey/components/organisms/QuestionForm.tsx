"use client";

import FirstQuestionHeader from "../molecules/FirstQuestionHeader";
import AddCommentQuestion from "../molecules/AddCommentQuestion";

interface Prop {
  surveyId: string;
}
export default function QuestionForm({ surveyId }: Prop) {
  return (
    <div className="flex flex-col gap-15 p-4">
      <FirstQuestionHeader title="dashboard.CommentBoxFirstQuestion.AddQuestion" />

      <AddCommentQuestion surveyId={surveyId} />
    </div>
  );
}
