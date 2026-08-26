import ApiClient from "@/services/ApiClient";

export interface createPayload {
  title: string;
  description: string;
  deadline: string;
  file: File;
}

export interface createResponse {
  message: string;
  data: {
    questions: [];
    id: string;
    userId: string;
    title: string;
    description: string;
    deadline: string;
    cover: null;
    status: string;
    link: null;
    createdAt: string;
    updatedAt: string;
    lastMilestone: number;
  };
}
export function createSurvey(payload: createPayload): Promise<createResponse> {
  const formData = new FormData();
  formData.append("title", payload.title);
  formData.append("description", payload.description);
  formData.append("deadline", payload.deadline);
  formData.append("file", payload.file);

  return ApiClient.post<createResponse>(`/survey`, formData);
}
