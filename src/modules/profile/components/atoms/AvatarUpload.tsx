import Images from "@/shared/components/atoms/Images";
import { UserRound } from "lucide-react";

interface AvatarUploadProps {
  avatar: string | null;
  onClick: () => void;
}

export default function AvatarUpload({ avatar, onClick }: AvatarUploadProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative w-20 h-20 rounded-full overflow-hidden ds-bg-form flex items-center justify-center shrink-0 focus:outline-none"
      aria-label="Change profile photo">
      {avatar ? (
        <Images
          src={avatar}
          alt="profile"
          className="object-cover w-full h-full"
        />
      ) : (
        <UserRound size={32} className="ds-text-secondary" />
      )}
    </button>
  );
}
