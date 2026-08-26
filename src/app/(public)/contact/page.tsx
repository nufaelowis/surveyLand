import ContactHeader from "@/modules/landing/components/organisms/ContactHeader";
import ContactSection from "@/modules/landing/components/organisms/ContactSection";
import PublicTemplate from "@/shared/components/template/PublicTemplate";

export default function page() {
  return (
    <PublicTemplate>
      <ContactHeader />
      <ContactSection />
    </PublicTemplate>
  );
}