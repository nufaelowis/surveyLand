import ApiClient from "@/services/ApiClient";

export interface ExportResponse {
  surveyId: string;
  surveyTitle: string;
  exportAt: string;
  headers: string[];
  rows: ExportRow[];
  count: number;
}

export interface ExportRow {
  id: string;
  surveyId: string;
  respondentName: string;
  respondentEmail: string;
  answers: Record<string, string>;
  submittedAt: string;
}

export interface ExportSurveyResponse {
  success: boolean;
  message: string;
  data: ExportResponse;
}
export function getSurveyExport(
  surveyId: string,
): Promise<ExportSurveyResponse> {
  return ApiClient.get<ExportSurveyResponse>(`/responses/survey/${surveyId}`);
}
