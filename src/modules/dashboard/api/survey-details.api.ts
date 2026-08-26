import ApiClient from "@/services/ApiClient";

export interface SurveyQuestion {
  qid: string;
  questionText: string;
  type: "mcq" | "textarea";
  choices: string[];
  isRequired: boolean;
}
export interface SurveyDetailsResponse {
  questions: SurveyQuestion[];
  id: string;
  userId: string;
  title: string;
  description: string;
  deadline: string;
  cover: string;
  status: "draft" | "published" | "closed";
  link: string | null;
  createdAt: string;
  updatedAt: string;
  lastMilestone: number;
}
export function getSurveyById(id: string): Promise<SurveyDetailsResponse> {
  return ApiClient.get<SurveyDetailsResponse>(`/survey/${id}`);
}
