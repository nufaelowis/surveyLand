import SignupForm from "@/modules/auth/components/organisms/SignupForm";
import AuthTemplate from "@/shared/components/template/AuthTemplate";

export default function page() {
  return (
    <AuthTemplate>
      <SignupForm />
    </AuthTemplate>
  );
}
