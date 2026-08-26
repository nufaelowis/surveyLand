import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { useTranslations } from "next-intl";


export default function EditHeader(){
    const t=useTranslations();
    return(
        <div className="flex flex-col gap-3 p-5 mt-5">
           <Title size="md" variant="primary" >
            {t("dashboard.editSurvey.edit")}
           </Title>
           <Text size="sm" variant="secondary" className="normal-case font-medium">
             {t("dashboard.editSurvey.canEdit")}
           </Text>
        </div>
    );
}