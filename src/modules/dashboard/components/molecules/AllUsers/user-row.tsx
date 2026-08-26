import Text from "@/shared/components/atoms/Text";
import { User } from "@/modules/dashboard/types/dashboard.types";
import { BadgeCheck, CircleX } from "@/assets/icons/icons";
import { avatar } from "@/assets/images/images";
import Image from "next/image";
import { useTranslations } from "next-intl";

interface UserRowProps {
  index: number;
  user: User;
}
export default function UserRow({ user, index }: UserRowProps) {
  const t = useTranslations("dashboard.GetAllUsers");
  // const router = useRouter();
  // const handleEdit = (userId: string) => {
  //   sessionStorage.setItem("editUserId", userId);
  //   router.push("/admin/dashboard/editRole");
  // };
  return (
    <tr className="ds-bg shadow-sm align-middle">
      <td className="px-2 md:px-4 py-3 md:py-4 text-center">{index}</td>

      <td className="px-4 py-5 rounded-l-xl">
        <div className="flex items-center gap-3">
          <Image
            src={user.image || avatar}
            alt={user.name}
            width={48}
            height={48}
            className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover border border-gray-100"
          />

          <div className="flex flex-col">
            <Text className="font-semibold ds-text-primary">{user.name}</Text>

            <Text className="hidden md:block ds-text-sm ds-text-secondary">
              {user.email}
            </Text>
          </div>
        </div>
      </td>

      <td className="px-4 py-4 text-center">
        <span
          className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium ${
            user.isEmailVerified
              ? "border border-green-200 bg-green-50 text-green-600"
              : "border border-red-200 bg-red-50 text-red-600"
          }`}
        >
          {user.isEmailVerified ? (
            <>
              <BadgeCheck size={16} />
              {t("verified")}
            </>
          ) : (
            <>
              <CircleX size={16} />
              {t("notVerified")}
            </>
          )}
        </span>
      </td>

      <td className="px-4 py-4 text-center">
        {/* <select className="min-w-27.5 ds-text-sm rounded-lg border px-3 py-2">
          <option>{user.role}</option>
        </select> */}
        <Text className="font-semibold ds-text-primary">{user.role}</Text>
      </td>

      <td className="px-4 py-4 text-center">
        {new Date(user.createdAt).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })}
      </td>

      {/* <td className="px-4 py-4 rounded-r-xl text-center flex flex-col gap-2">
        <Button
          variant="secondary"
          size="sm"
          className="w-full inline-flex justify-center items-center gap-2 border-red-600 text-red-600 hover:bg-red-50"
        >
          <Trash2 size={16} fill="currentColor" />
          <span className="hidden md:inline">{t("delete")}</span>
        </Button>
        <Button
          onClick={() => handleEdit(user.id)}
          variant="secondary"
          size="sm"
          className="w-full inline-flex justify-center items-center gap-2 border-blue-600 text-blue-600 hover:bg-blue-50"
        >
          <Pencil size={16} fill="currentColor" />
          <span className="hidden md:inline">{t("edit")}</span>
        </Button>
      </td> */}
    </tr>
  );
}
