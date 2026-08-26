import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { faq2Data } from "@/modules/landing/utils/data";
import Text from "@/shared/components/atoms/Text";
const FormType = () => {
  const t = useTranslations();
  const forms = t.raw(faq2Data.formsKey);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 ">
      {forms.map((form: string, index: number) => (
        <div
          className="ds-bg-light-blue ds-rounded-md flex items-center gap-2 p-2"
          key={index}
        >
          <span className="flex items-center justify-center w-6 h-6 rounded-full ds-bg-primary text-white">
            <ChevronRight size={16} />
          </span>
          <Text variant="black" className="font-medium">
            {form}
          </Text>
        </div>
      ))}
    </div>
  );
};

export default FormType;
