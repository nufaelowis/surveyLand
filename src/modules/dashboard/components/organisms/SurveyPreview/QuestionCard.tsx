import Card from "../../atoms/SurveyPreview/Card";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";

interface Props {
  index: number;
  question: string;
  options?: string[];
  type: "mcq" | "textarea";
}

export default function QuestionCard({
  index,
  question,
  options,
  type,
}: Props) {
  const t = useTranslations("dashboard.surveyPreview");
  return (
    <Card className="p-5">
      <div className="flex gap-4">
        <div className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-md bg-cyan-500 text-white">
          {index}
        </div>

        <div className="flex-1 space-y-4">
          <Text size="md" className="font-medium">
            {question}
          </Text>

          {type === "mcq" ? (
            <div className="space-y-2">
              {options?.map((option, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input type="radio" disabled />
                  <span>{option}</span>
                </div>
              ))}
            </div>
          ) : (
            <textarea
              placeholder={t("writeAnswer")}
              className="min-h-25 w-full rounded-xl border border-gray-200 p-4 outline-none"
            />
          )}
        </div>
      </div>
    </Card>
  );
}
