import ApiClient from "@/services/ApiClient";

interface VerifyProp {
  data: {
    email: string;
    otp: string;
  };
}

interface Response {
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    user: {
      id: string;
      email: string;
      name: string;
      role: string;
    };
  };
}
export default function VerifyOTP({ data }: VerifyProp): Promise<Response> {
  return ApiClient.post<Response>("/auth/register/verify", data);
}
