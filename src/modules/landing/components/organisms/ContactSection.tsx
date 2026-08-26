import ContactInfoCard from "./ContactInfoCard";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <div className="ds-container pb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ContactInfoCard />
        <ContactForm />
      </div>
    </div>
  );
}
