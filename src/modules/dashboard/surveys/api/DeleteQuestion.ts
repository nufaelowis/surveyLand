import ApiClient from "@/services/ApiClient";

interface QuestionParams {
  surveyId: string;
  questionId: string;
}
interface QuestionsResponse {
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
export function DeleteQuestion({
  surveyId,
  questionId,
}: QuestionParams): Promise<QuestionsResponse> {
  return ApiClient.delete<QuestionsResponse>(
    `/questions/${surveyId}/qid/${questionId}`,
  );
}
