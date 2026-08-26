import ApiClient from "@/services/ApiClient";

interface PublicLinkProp {
  link: string;
}
interface Response {
  questions: {
    qid: string;
    questionText: string;
    type: string;
    choices: null | string[];
    isRequired: boolean;
  }[];
  id: string;
  userId: string;
  title: string;
  description: string;
  deadline: string;
  cover: null | string;
  status: string;
  link: null | string;
  createdAt: string;
  updatedAt: string;
  lastMilestone: number;
}
export function getQuestionsUsePublicLink({
  link,
}: PublicLinkProp): Promise<Response> {
  return ApiClient.get<Response>(`/survey/survey/${link}`);
}
