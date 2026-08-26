interface Props {
  checked?: boolean;
}

export default function Radio({ checked }: Props) {
  return (
    <div
      className={`flex h-4 w-4 items-center justify-center rounded-full border ${
        checked ? "border-cyan-500" : "border-gray-400"
      }`}
    >
      {checked && <div className="h-2 w-2 rounded-full bg-cyan-500" />}
    </div>
  );
}
