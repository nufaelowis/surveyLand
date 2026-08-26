import ApiClient from "@/services/ApiClient";

interface ResponseProp {
  responseId: string;
  updatedData: {
    surveyId: string;
    respondentName: string;
    respondentEmail: string;
    answers: {
      [key: string]: string | null;
    };
  };
}
interface Response {
  success: boolean;
  message: string;
  data: {
    id: string;
    surveyId: string;
    respondentName: string;
    respondentEmail: string;
    answers: {
      [key: string]: string | null;
    };
    submittedAt: string;
  };
}
export function UpdateResponse({
  responseId,
  updatedData,
}: ResponseProp): Promise<Response> {
  return ApiClient.put<Response>(`/responses/${responseId}`, updatedData);
}
