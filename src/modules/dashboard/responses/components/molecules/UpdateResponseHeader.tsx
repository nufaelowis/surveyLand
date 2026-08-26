"use client";
import Text from "@/shared/components/atoms/Text";
import { Trash2 } from "@/assets/icons/icons";
import { useTranslations } from "next-intl";
import { useDeleteResponse } from "../../hooks/useDeleteResponse";
import Button from "@/shared/components/atoms/Button";
import { errorAlert, successAlert } from "@/shared/utils/sweetAlert";
import { useRouter } from "next/navigation";
interface Prop {
  responseId: string;
}
export default function UpdateResponseHeader({ responseId }: Prop) {
  const t = useTranslations();
  const router=useRouter();
  const { mutate: mutateDelete, isPending: isPendingDelete } =
    useDeleteResponse();
    const handleDelete = ()=>{
      mutateDelete({responseId},
        {onSuccess:()=>{
          successAlert(t("updateResponse.deleteSucceeded"));
          router.push("/admin/dashboard/allResponses");
        },
      onError:()=>{
        errorAlert(t("updateResponse.deleteFailed"));
      }}
      )
    }
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-center lg:gap-0">
      {/* Left Side */}
      <div className="flex flex-col gap-3">
        <Text size="lg" variant="dark" className="font-medium">
          {t("updateResponse.updateResponse")}
        </Text>
        <Text size="sm" variant="secondary" className="font-medium">
          {t("updateResponse.updateInfo")}
        </Text>
      </div>
      {/* Right Side */}
      <Button
        onClick={handleDelete}

        size="sm"
        variant="red"
        className="p-2 border border-red-500"
      >
        {isPendingDelete ? (
          t("updateResponse.deleting")
        ) : (
          <span className="flex flex-row items-center gap-2">
            <Trash2 className="w-6 h-6 text-red-500" />
            <Text size="sm" variant="white" className="font-medium text-red-500">
              {t("updateResponse.deleteResponse")}
            </Text>
          </span>
        )}
      </Button>
    </div>
  );
}
