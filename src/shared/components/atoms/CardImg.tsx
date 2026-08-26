import Image, { StaticImageData } from "next/image";

interface CardImgProps {
  src: StaticImageData | string;
  alt: string;
  className?: string;
}

export default function CardImg({ src, alt, className }: CardImgProps) {
  return (
    <div className={`relative w-full h-52 ${className ?? ""}`}>
      <Image src={src} alt={alt} fill className="object-cover" />
    </div>
  );
}
