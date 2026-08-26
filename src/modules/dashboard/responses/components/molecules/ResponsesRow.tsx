import Image from "next/image";
import { avatar } from "@/assets/images/images";
import { Eye } from "@/assets/icons/icons";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/atoms/Button";
import Link from "next/link";
import { AuthService } from "@/services/authService";

interface ResponseRowProps {
  index: number;
  response: {
    id: string;
    surveyId: string;
    respondentName: string;
    respondentEmail: string;
    answers: Record<string, string>;
    submittedAt: string;
  };
}

export default function ResponsesRow({ response, index }: ResponseRowProps) {
  const t = useTranslations("dashboard.ResponsesTable");
  const formattedSubmittedAtDate = response.submittedAt
    ? new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "Africa/Cairo",
      }).format(new Date(response.submittedAt))
    : "—";

  const answerCount = Object.keys(response.answers).length;

  return (
    <tr className="ds-bg  align-middle transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/40">
      <td className="px-2 md:px-4 py-3 md:py-4 text-center rounded-l-xl ds-text-secondary text-sm">
        {index}
      </td>

      <td className="px-4 py-4">
        <div className="flex items-center gap-3 min-w-0">
          <Image
            src={avatar}
            alt={response.respondentName}
            width={48}
            height={48}
            className="h-10 w-10 rounded-full object-cover border border-gray-100 shrink-0"
          />
          <span
            className="font-semibold ds-text-primary truncate max-w-40 block"
            title={response.respondentName}
          >
            {response.respondentName || "—"}
          </span>
        </div>
      </td>

      <td
        className="px-4 py-4 text-center truncate max-w-48"
        title={response.respondentEmail}
      >
        <span className="ds-text-secondary text-sm">
          {response.respondentEmail}
        </span>
      </td>

      <td className="px-4 py-4 text-center">
        <span
          className="ds-text-alt bg-sky-200 ds-border-sm rounded-md px-2 py-1 text-xs font-medium truncate inline-block max-w-28"
          title={response.surveyId}
        >
          {response.surveyId}
        </span>
      </td>

      <td className="px-4 py-4 text-center">
        <span className="ds-text-alt bg-sky-200 ds-border-sm rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap">
          {answerCount} {t("answers")}
        </span>
      </td>

      <td className="px-4 py-4 text-center ds-text-secondary text-sm whitespace-nowrap">
        {formattedSubmittedAtDate}
      </td>

      <td className="px-4 py-4 text-center rounded-r-xl">
        <Link
          href={
            AuthService.getRole() === "ADMIN"
              ? `/admin/dashboard/responses/${response.id}/updateResponse`
              : `/dashboard/responses/${response.id}/responseDetails`
          }
        >
          <Button
            variant="white"
            size="sm"
            className="ds-text-secondary hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <span
              className="flex items-center justify-center"
              title={t("actions")}
            >
              <Eye className="w-5 h-5" />
            </span>
          </Button>
        </Link>
      </td>
    </tr>
  );
}
