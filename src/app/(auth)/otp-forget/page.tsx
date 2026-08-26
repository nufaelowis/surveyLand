import React from "react";
import OTPForgetForm from "@/modules/auth/components/otp-forget-form";
import GuestTemplate from "@/shared/components/template/GuestTemplate";

export default function Page() {
  return (
    <GuestTemplate>
      <OTPForgetForm />
    </GuestTemplate>
  );
}
