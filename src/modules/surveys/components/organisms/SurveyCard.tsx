import SurveyCardImage from "../atoms/SurveyCardImage";
import SurveyCardMeta from "../molecules/SurveyMeta";
import SurveyCardActions from "../molecules/SurveyActions";
import { Survey } from "../../api/survey.api";

interface Props {
  survey: Survey;
  onPreview: () => void;
  onEdit: () => void;
  onPublish: () => void;
  onCopyLink: () => void;
  onDelete: () => void;
  onDetails: () => void;
}

export default function SurveyCard({
  survey,
  onPreview,
  onEdit,
  onPublish,
  onCopyLink,
  onDelete,
  onDetails,
}: Props) {
  return (
    <div className="flex flex-col ds-bg rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-150">
      <SurveyCardImage
        cover={survey.cover}
        onEdit={onEdit}
        onPreview={onPreview}
        onPublish={onPublish}
        onCopyLink={onCopyLink}
        onDelete={onDelete}
      />
      <SurveyCardMeta survey={survey} />
      <SurveyCardActions
        onPreview={onPreview}
        onEdit={onEdit}
        onDetails={onDetails}
      />
    </div>
  );
}
