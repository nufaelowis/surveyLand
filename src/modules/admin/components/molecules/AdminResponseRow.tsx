import Text from "@/shared/components/atoms/Text";
import { SurveyResponse } from "@/modules/dashboard/types/dashboard.types";
// import { useGetSurveyById } from "@/modules/dashboard/surveys/hooks/useGetSurveyById";

interface AdminResponseRowProps {
  response: SurveyResponse;
  // surveyId: string;
  surveyTitle: string;
}

export default function AdminResponseRow({
  response,
  surveyTitle
  // surveyId,
}: AdminResponseRowProps) {
  // const { data: SurveyDetails } = useGetSurveyById({ surveyId });
  const initials = response.respondentName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const preview = Object.values(response.answers)[0] ?? "—";

  const formattedDate = new Date(response.submittedAt).toLocaleDateString(
    "en-US",
    { month: "short", day: "numeric", year: "numeric" },
  );

  return (
    <div className="flex items-center w-full py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
      <div className="w-[25%]">
        <Text
          size="sm"
          variant="dark"
          center={false}
          className="font-medium truncate"
        >
          {surveyTitle}
          {/* {SurveyDetails?.title} */}
        </Text>
      </div>
      <div className="w-[25%] flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center shrink-0">
          <Text
            size="xs"
            variant="dark"
            center={true}
            className="font-semibold"
          >
            {initials}
          </Text>
        </div>
        <Text
          size="sm"
          variant="dark"
          center={false}
          className="font-medium truncate"
        >
          {response.respondentName}
        </Text>
      </div>
      <div className="w-[30%]">
        <Text
          size="sm"
          variant="secondary"
          center={true}
          className="truncate font-medium"
        >
          {preview}
        </Text>
      </div>
      <div className="w-[20%] flex justify-end">
        <Text size="sm" variant="secondary" center={false}>
          {formattedDate}
        </Text>
      </div>
    </div>
  );
}
