import Radio from "../../atoms/SurveyPreview/Radio";
import Text from "@/shared/components/atoms/Text";

interface Props {
  label: string;
  checked?: boolean;
}

export default function QuestionOption({ label, checked }: Props) {
  return (
    <div className="flex items-center gap-2">
      <Radio checked={checked} />

      <Text size="sm">{label}</Text>
    </div>
  );
}
