import ApiClient from "@/services/ApiClient";

export interface Question {
  qid: string;
  questionText: string;
  type: "mcq" | "text" | "rating";
  choices: string[];
  isRequired: boolean;
}

export interface Survey {
  id: string;
  userId: string;
  title: string;
  description: string;
  deadline: string;
  cover: string | null;
  status: "open" | "draft" | "published" | "closed";
  link: string | null;
  createdAt: string;
  updatedAt: string;
  lastMilestone: number;
  questions: Question[];
}

export interface GetAllSurveysResponse {
  data: Survey[];
  total: number;
  page: number;
  pageSize: number;
}

export function getAllSurveys(): Promise<GetAllSurveysResponse> {
  return ApiClient.get<GetAllSurveysResponse>("/survey?page=1&pageSize=200");
}

export function deleteSurvey(id: string): Promise<void> {
  return ApiClient.delete(`/survey/${id}`);
}

export function publishSurvey(id: string): Promise<{ link: string }> {
  return ApiClient.patch<{ link: string }>(`/survey/${id}/link`);
}