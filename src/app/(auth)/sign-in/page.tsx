import LoginForm from "@/modules/auth/components/LoginForm";
import AuthTemplate from "@/shared/components/template/AuthTemplate";

export default function page() {
  return (
    <AuthTemplate>
      <LoginForm />
    </AuthTemplate>
  );
}
