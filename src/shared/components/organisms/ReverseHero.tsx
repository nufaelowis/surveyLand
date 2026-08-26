import Title from "../atoms/Title";
import Text from "../atoms/Text";
import Images from "../atoms/Images";
import Button from "../atoms/Button";
import { StaticImageData } from "next/image";

interface props {
  title: React.ReactNode;
  text: string;
  btn1: string;
  img: string | StaticImageData;
  withShape?: boolean;
}
export default function HeroSections({
  title,
  text,
  btn1,
  img,
  withShape = false,
}: props) {
  return (
    <div className="flex flex-col md:flex-row items-center gap-12 py-12 max-w-6xl mx-auto">
      {/* IMAGE */}
      <div className="relative w-full max-w-105 aspect-410/380 mx-auto">
        {withShape && (
          <div
            className="absolute inset-0 ds-rounded-4xl -rotate-6"
            style={{
              background: `linear-gradient(135deg, var(--color-primary), var(--color-primary-300))`,
            }}
          />
        )}

        <div
          className={`absolute inset-[8%] z-10 overflow-hidden ds-rounded-3xl ${
            withShape ? "ds-border-md ds-bg" : ""
          }`}
        >
          <Images src={img} alt="hero" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* TEXT */}
      <div className="max-w-xl space-y-6 text-center md:text-left">
        <Title center={true} className="font-normal">{title}</Title>
        <Text center={true} size="lg" className="leading-relaxed">
          {text}
        </Text>
        <Button size="md">{btn1}</Button>
      </div>
    </div>
  );
}
