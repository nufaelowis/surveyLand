import ApiClient from "@/services/ApiClient";

interface SurveyParams {
  surveyId: string;
  form: {
    title: string;
    description: string;
    deadline: string;
    status: string;
  };
}

export function UpdateSurvey({
  surveyId,
  form,
}: SurveyParams): Promise<SurveyParams> {
  return ApiClient.put<SurveyParams>(`/survey/${surveyId}`, form);
}
