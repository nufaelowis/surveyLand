import ApiClient from "@/services/ApiClient";

interface OTPProp {
  data: {
    email: string;
  };
}

interface Response {
  success: boolean;
  message: string;
  data: {
    otp: string;
  };
}
export function ResendOTP({ data }: OTPProp): Promise<Response> {
  return ApiClient.post<Response>("/auth/otp/resend", data);
}
