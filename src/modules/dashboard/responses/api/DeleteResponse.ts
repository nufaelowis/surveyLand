import ApiClient from "@/services/ApiClient";

interface Prop {
  responseId: string;
}
interface Response {
  success: boolean;
  message: string;
  data: null;
}
export function DeleteResponse({ responseId }: Prop): Promise<Response> {
  return ApiClient.delete<Response>(`/responses/${responseId}`);
}
