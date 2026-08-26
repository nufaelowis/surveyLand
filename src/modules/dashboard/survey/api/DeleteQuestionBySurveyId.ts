import ApiClient from "@/services/ApiClient";

interface Parameters {
  surveyId: string;
  questionId: string;
}
interface DeleteResponse {
  success: boolean;
  message: string;
  data: {
    questions: {
      qid: string;
      questionText: string;
      type: string;
      choices: null | string[];
      isRequired: boolean;
    }[];
    id: string;
    userId: string;
    title: string;
    description: string;
    deadline: string;
    cover: null | string;
    status: string;
    link: null | string;
    createdAt: string;
    updatedAt: string;
    lastMilestone: number;
  };
}
export default function DeleteQuestionBySurveyId({
  surveyId,
  questionId,
}: Parameters) {
  return ApiClient.delete<DeleteResponse>(
    `questions/${surveyId}/qid/${questionId}`,
  );
}
