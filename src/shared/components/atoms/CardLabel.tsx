export default function CardLabel({ label }: { label: string }) {
  return (
    <h3 className="text-lg font-semibold whitespace-nowrap text-center">
      {label}
    </h3>
  );
}
