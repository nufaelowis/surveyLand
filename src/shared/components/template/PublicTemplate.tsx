import FooterSection from "../organisms/FooterSection";
import ConditionalNavbar from "@/shared/components/organisms/ConditionalNav";

interface Props {
  children: React.ReactNode;
}
export default function PublicTemplate({ children }: Props) {
  return (
    <>
      <ConditionalNavbar />
      <main>{children}</main>
      <FooterSection />
    </>
  );
}
