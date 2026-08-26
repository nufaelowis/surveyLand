import ApiClient from "@/services/ApiClient";

interface SurveyProp {
  surveyId: string;
}
interface SurveyResponse {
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
}
export function GetSurveyById({
  surveyId,
}: SurveyProp): Promise<SurveyResponse> {
  return ApiClient.get<SurveyResponse>(`/survey/${surveyId}`);
}
