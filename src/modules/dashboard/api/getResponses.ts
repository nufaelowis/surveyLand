import ApiClient from "@/services/ApiClient";
import { GetAllResponsesResponse } from "../types/dashboard.types";

export function getAllResponses() {
  return ApiClient.get<GetAllResponsesResponse>("/responses");
}
