import React from "react";
import ForgotPasswordForm from "@/modules/auth/components/template/ForgetForm";
import GuestTemplate from "@/shared/components/template/GuestTemplate";
export default function Page() {
  return (
    <GuestTemplate>
      <ForgotPasswordForm />
    </GuestTemplate>
  );
}
