import CopyRight from "../atoms/CopyRight";
import Line from "../atoms/Line";
import FooterBody from "../molecules/Footer/FooterBody";
import FooterHeader from "../molecules/Footer/FooterHeader";

export default function FooterSection() {
  return (
    <div className="w-full ds-bg h-full flex flex-col items-center gap-10 py-10 px-3 lg:px-30 mx-auto">
      <FooterHeader />
      <Line />
      <FooterBody />
      <Line />
      <CopyRight />
    </div>
  );
}
