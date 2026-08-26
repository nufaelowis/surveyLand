import Link from "next/link";

interface AnchorProps {
  href: string;
  label: string;
  external?: boolean;
}

export default function Anchor({ href, label, external = false }: AnchorProps) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="ds-text-secondary underline hover:opacity-80 transition-opacity duration-200">
      {label}
    </Link>
  );
}
