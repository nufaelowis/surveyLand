import ApiClient from "@/services/ApiClient";

interface SurveyParams {
  surveyId: string | undefined;
}
interface QuestionsResponse {
  success: boolean;
  message: string;
  data: {
    qid: string;
    questionText: string;
    type: string;
    choices: null | string[];
    isRequired: boolean;
  }[];
}
export function GetAllQuestions({
  surveyId,
}: SurveyParams): Promise<QuestionsResponse> {
  return ApiClient.get<QuestionsResponse>(`questions/${surveyId}`);
}
