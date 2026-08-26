import ExportSettingsItem from "../molecules/ExportSettingsItem";
import Button from "@/shared/components/atoms/Button";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import InputForm from "@/shared/components/atoms/Input";
import InfoBox from "../molecules/InfoBox";
import { useTranslations } from "next-intl";
interface Props {
  includeName: boolean;
  includeEmail: boolean;
  includeDate: boolean;
  includeAnswers?: boolean;

  fileName: string;
  onToggleName: () => void;
  onToggleEmail: () => void;
  onToggleDate: () => void;
  onToggleAnswers?: () => void;
  onFileNameChange: (value: string) => void;
  onExport: () => void;
}

export default function ExportSettingsPanel(props: Props) {
  const t=useTranslations("dashboard.export");
  return (
    <div className="rounded-2xl border ds-border p-5 ds-bg">
      <Title className="font-semibold text-lg mb-4">{t("exportSettings")}</Title>
      <Text size="md">{t("exportDesc")} </Text>
      <ExportSettingsItem
        title={t("includeName")}
        checked={props.includeName}
        onChange={props.onToggleName}
      />

      <ExportSettingsItem
        title={t("includeEmail")}
        checked={props.includeEmail}
        onChange={props.onToggleEmail}
      />

      <ExportSettingsItem
        title={t("includeSubmission")}
        checked={props.includeDate}
        onChange={props.onToggleDate}
      />
      <ExportSettingsItem
        title={t("includeAnswers")}
        checked={props.includeAnswers ?? false}
        onChange={props.onToggleAnswers ?? (() => {})}
      />
      <div className="my-4">
        <Text className="mb-1">{t("fileName")}</Text>
        <InputForm
          value={props.fileName}
          onChange={(e) => props.onFileNameChange(e.target.value)}
        />
      </div>
      <InfoBox value="fileExported" />
      <Button onClick={props.onExport} className="w-full mt-6 ">
        {t("exportExcel")}
      </Button>
    </div>
  );
}
