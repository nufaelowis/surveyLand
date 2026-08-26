import ApiClient from "@/services/ApiClient";

interface QuestionPayload {
  surveyId: string;
  payload: {
    questions: {
      questionText: string;
      type: string;
      isRequired: boolean;
    }[];
  };
}

interface QuestionResponse {
  success: boolean;
  message: string;
  data: {
    questions: [
      {
        qid: string;
        questionText: string;
        type: string;
        choices: null | string[];
        isRequired: boolean;
      },
    ];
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
export function CreateQuestionBySurveyId({
  surveyId,
  payload,
}: QuestionPayload): Promise<QuestionResponse> {
  return ApiClient.post<QuestionResponse>(`/questions/${surveyId}`, payload);
}
