import Button from "@/shared/components/atoms/Button";
interface Props {
  onClick: () => void;
  children: React.ReactNode;
}

export default function NavIconButton({ onClick, children }: Props) {
  return (
    <Button onClick={onClick} className="p-2">
      {children}
    </Button>
  );
}
