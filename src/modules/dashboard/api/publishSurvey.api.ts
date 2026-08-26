import ApiClient from "@/services/ApiClient";

export interface PublishSurveyResponse {
  link: string;
}

export function publishSurvey(
  surveyId: string,
): Promise<PublishSurveyResponse> {
  return ApiClient.patch<PublishSurveyResponse>(
    `/survey/${surveyId}/link`,
  );
}