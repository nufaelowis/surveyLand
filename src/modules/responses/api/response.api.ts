import ApiClient from "@/services/ApiClient";

export interface Response {
  id: string;
  surveyId: string;
  respondentName: string;
  respondentEmail: string;
  answers: Record<string, string>;
  submittedAt: string;
}

export interface GetResponseByIdResponse {
  success: boolean;
  message: string;
  data: Response;
}

export function getResponseById(
  responseId: string,
): Promise<GetResponseByIdResponse> {
  return ApiClient.get<GetResponseByIdResponse>(`/responses/${responseId}`);
}