// from getAllSurveys
export interface Survey {
  id: string;
  title: string;
  status: "open" | "draft" | "published" | "closed";
  updatedAt: string;
}

export interface GetAllSurveysResponse {
  data: Survey[];
  total: number;
  page: number;
  pageSize: number;
}

// from getAll responses
export interface SurveyResponse {
  id: string;
  surveyId: string;
  respondentName: string;
  respondentEmail: string;
  answers: Record<string, string>;
  submittedAt: string;
}

export interface GetAllResponsesResponse {
  success: boolean;
  message: string;
  data: SurveyResponse[];
}

// UI
export interface DashboardStats {
  totalSurveys: number;
  draftSurveys: number;
  publishedSurveys: number;
  totalResponses: number;
}

export interface StatCardItem {
  id: string;
  label: string;
  value: number;
  subtitle: string;
  iconBgColor: string;
  iconColor: string;
}

export interface QuickAction {
  id: number;
  label: string;
  icon: React.ElementType;
  iconbgColor: string;
  iconColor: string;
  href: string;
}

export interface SurveyStatusData {
  label: string;
  value: number;
  color: string;
}
// interface for get all users
export interface User {
  id: string;
  name: string;
  image: string;
  email: string;
  isEmailVerified: boolean;
  role: string;
  createdAt: string;
}
