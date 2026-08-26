import ApiClient from "@/services/ApiClient";

interface ResponseProps {
  link: string;
  responsedata: {
    respondentEmail: string;
    respondentName: string;
    answers: {
      [questionId: string]: string;
    };
  };
}
interface Response {
  message: string;
}
export function createResponseUsePublicLink({
  link,
  responsedata,
}: ResponseProps): Promise<Response> {
  return ApiClient.post<Response>(
    `survey/survey/${link}/response`,
    responsedata,
  );
}
