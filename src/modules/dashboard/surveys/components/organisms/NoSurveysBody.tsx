"use client";
import { useGetProfileData } from "@/modules/dashboard/hooks/useGetProfileData";
import Button from "@/shared/components/atoms/Button";
import PageHeader from "@/shared/components/molecules/PageHeader";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { noSurvey } from "@/assets/images/images";
import Text from "@/shared/components/atoms/Text";
import Link from "next/link";

export default function NoSurveysBody() {
  const t = useTranslations("dashboard.noSurveys");
  const router = useRouter();
  const { data, isPending } = useGetProfileData();
  const name = data?.name.trim().split(" ")[0];
  {
    if (isPending) {
      return t("loading");
    }
    return (
      <div className="flex flex-col gap-5">
        {/* Header */}
        <PageHeader
          title={t("title", { name: name ?? "" })}
          subtitle={t("description", { name: name ?? "" })}
          action={
            <Button
              variant="primary"
              size="sm"
              center={false}
              className="lg:px-5 lg:py-3"
              onClick={() => router.push("/dashboard/create")}
            >
              + {t("createSurvey")}
            </Button>
          }
        />
        {/* Body */}
        <div className="flex flex-col justify-center items-center gap-3">
          <Image
            src={noSurvey}
            alt={t("noSurveysImg")}
            width={750}
            height={500}
          />
          <Text size="lg" variant="secondary" className="font-medium text-center">
            {t("noSurveys")}
          </Text>
          <Link href="/dashboard/create">
            <Button size="md" variant="primary">
              {t("createSurvey")}
            </Button>
          </Link>
        </div>
      </div>
    );
  }
}
