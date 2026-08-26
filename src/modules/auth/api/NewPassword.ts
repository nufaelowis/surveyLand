import ApiClient from '@/services/ApiClient'

interface newPasswordPayload{
    email:string;
    otp:string;
    newPassword:string;
}

interface newPasswordResponse{
    message:string;
}
export default function NewPassword(payload:newPasswordPayload):Promise<newPasswordResponse[]>{
  return ApiClient.post<newPasswordResponse[]>(`/auth/reset-password`,payload)
}
