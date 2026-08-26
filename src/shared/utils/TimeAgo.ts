import type { useTranslations } from "next-intl";

type TFunc = ReturnType<typeof useTranslations>;

export function timeAgo(dateString: string, t: TFunc): string {
  const diff = Date.now() - new Date(dateString).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return t("today");
  if (days === 1) return t("yesterday");
  return t("daysAgo", { days });
}

export function timeAgoShort(dateString: string, t: TFunc): string {
  const diff = Date.now() - new Date(dateString).getTime();
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (minutes < 1) return t("justNow");
  if (minutes < 60) return t("minutesAgo", { minutes });
  if (hours < 24) return t("hoursAgo", { hours });
  if (days === 1) return t("yesterdayShort");
  return t("daysAgoShort", { days });
}
