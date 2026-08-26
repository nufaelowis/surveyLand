import ApiClient from "@/services/ApiClient";

interface SurveyParams{
    surveyId:string;
}

interface Response{
    success:boolean;
    message:string;
    data:{
        qid:string;
        questionText:string;
        type:string;
        choices:null|string[];
        isRequired:boolean;

    }[];
}

export function getAllQuestionsBySurveyId({surveyId}:SurveyParams):Promise<Response>{
    return ApiClient.get<Response>(`/questions/${surveyId}`);

}