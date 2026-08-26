import ApiClient from "@/services/ApiClient";

interface SurveyParams {
  surveyId: string;
}

interface Response {
  link: string;
}
export function CreatePublishLink({
  surveyId,
}: SurveyParams): Promise<Response> {
  return ApiClient.patch<Response>(`survey/${surveyId}/link`);
}
