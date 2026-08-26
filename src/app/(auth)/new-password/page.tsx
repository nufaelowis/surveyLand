import NewPasswordForm from "@/modules/auth/components/NewPasswordForm";
import GuestTemplate from "@/shared/components/template/GuestTemplate";

export default function page() {
  return (
    <GuestTemplate>
      <NewPasswordForm/>
    </GuestTemplate>
  );
}
