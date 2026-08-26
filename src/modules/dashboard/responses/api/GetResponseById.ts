import ApiClient from "@/services/ApiClient";

interface ResponseProp {
  responseId: string;
}
interface ResponseData {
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
export function GetResponseById({
  responseId,
}: ResponseProp): Promise<ResponseData> {
  return ApiClient.get<ResponseData>(`/responses/${responseId}`);
}
