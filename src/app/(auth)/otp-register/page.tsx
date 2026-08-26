import VerifyOTPRegister from "@/modules/auth/components/organisms/VerifyOTPRegister";
import AuthTemplate from "@/shared/components/template/AuthTemplate";

export default function page() {
  return (
    <AuthTemplate>
      <div className="w-full h-screen">
        <VerifyOTPRegister />
      </div>
    </AuthTemplate>
  );
}
