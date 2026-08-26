import Text from "@/shared/components/atoms/Text";
import Button from "@/shared/components/atoms/Button";
import Image from "next/image";
import { AddLogoImage } from "@/assets/images/images";
import { useTranslations } from "next-intl";
interface Prop{
    title:string;
}
export default function FirstQuestionHeader({ title }:Prop) {
    const t=useTranslations();
  return (
    <div className="flex flex-col gap-9">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-30 justify-between">
          <Text
            size="lg"
            variant="dark"
            className="p-0 normal-case font-regular"
          >
            {t(`${title}`)}
          </Text>
          <div className="flex flex-row gap-4">
            <Button variant="orange" size="md" className="w-40 h-10">
              {t("dashboard.CommentBoxFirstQuestion.View")}
            </Button>
            <Button variant="primary" size="md" className="w-40 h-10">
              {t("dashboard.CommentBoxFirstQuestion.CreateSurvey")}
            </Button>
          </div>
        </div>
        <div className="flex flex-row justify-start">
          <Button
            variant="outline1"
            size="xl"
            className="relative ds-bg w-60 h-13.5 flex flex-row  ds-border-sm"
          >
            <Image
              src={AddLogoImage}
              alt="Add Logo Image"
              className="w-10 h-8 absolute inset-s-5"
            />
            <Text
              size="lg"
              variant="dark"
              className="p-0 normal-case font-regular"
            >
              {t("dashboard.CommentBoxFirstQuestion.AddLogo")}
            </Text>
          </Button>
        </div>
      </div>
      <div className="ds-bg flex flex-col px-4 rounded-lg lg:flex-row lg:justify-between lg:items-center">
        <Text
          size="lg"
          variant="alt"
          className="py-2.5 normal-case font-medium"
        >
          {t("dashboard.CommentBoxFirstQuestion.Explaining")}
        </Text>
        <Button variant="primary" size="xl" className="w-20 h-10 px-5 py-2.5">
          {t("dashboard.CommentBoxFirstQuestion.Edit")}
        </Button>
      </div>
    </div>
  );
}