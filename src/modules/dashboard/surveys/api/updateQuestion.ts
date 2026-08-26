import ApiClient from "@/services/ApiClient";

export interface UpdateQuestionPayload {
  questionText: string;
  type: string;
  choices?: string[];
  isRequired: boolean;
}
export interface UpdateQuestionResponse {
  success: boolean;
  message: string;
  data: {
    questions: {
      qid: string;
      questionText: string;
      type: string;
      choices: string[];
      isRequired: boolean;
    }[];

    id: string;
    userId: string;
    title: string;
    description: string;
    deadline: string;
    cover: string;
    status: string;
    link: string | null;
    createdAt: string;
    updatedAt: string;
    lastMilestone: number;
  };
}

export function updateQuestion(
  surveyId: string,
  qid: string,
  payload: UpdateQuestionPayload,
): Promise<UpdateQuestionResponse> {
  return ApiClient.put<UpdateQuestionResponse>(
    `/questions/${surveyId}/qid/${qid}`,
    payload,
  );
}
