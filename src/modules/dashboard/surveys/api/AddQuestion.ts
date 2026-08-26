import ApiClient from "@/services/ApiClient";

interface QuestionPayload {
  surveyId: string;
  questiondata: {
    questions: {
      questionText: string;
      type: string;
      choices?: string[];
      isRequired: boolean;
    }[];
  };
}
interface QuestionResponse {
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
export function AddQuestion({
  surveyId,
  questiondata,
}: QuestionPayload): Promise<QuestionResponse> {
  return ApiClient.post<QuestionResponse>(
    `/questions/${surveyId}`,
    questiondata,
  );
}
