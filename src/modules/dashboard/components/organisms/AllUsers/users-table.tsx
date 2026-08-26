import UserRow from "@/modules/dashboard/components/molecules/AllUsers/user-row";
import { User } from "@/modules/dashboard/types/dashboard.types";
import { useTranslations } from "next-intl";

interface UsersTableProps {
  users: User[];
  startIndex: number;
}

export default function UsersTable({ users, startIndex }: UsersTableProps) {
  const t = useTranslations("dashboard.GetAllUsers");
  return (
    <div className="overflow-x-auto rounded-xl border ds-bg">
      <table className="w-full min-w-250 border-separate border-spacing-y-2">
        <thead className="ds-bg-primary-300">
          <tr className="text-left ds-text-alt ds-text-sm">
            <th className="px-3 md:px-6 py-4 font-medium text-center">ID</th>
            <th className="px-3 md:px-6 py-4 font-medium text-start">
              {t("user")}
            </th>
            <th className="px-3 md:px-6 py-4 font-medium text-center">
              {t("emailverify")}
            </th>
            <th className="px-3 md:px-6 py-4 font-medium text-center">
              {t("role")}
            </th>
            <th className="px-3 md:px-6 py-4 font-medium text-center">
              {t("createdAt")}
            </th>
            {/* <th className="px-3 md:px-6 py-4 text-center font-medium">
              {t("actions")}
            </th> */}
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <UserRow key={user.id} user={user} index={startIndex + index + 1} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
