"use client";

import { useState } from "react";
import UsersHeader from "@/modules/dashboard/components/molecules/AllUsers/users-header";
import UsersTable from "@/modules/dashboard/components/organisms/AllUsers/users-table";
import Text from "@/shared/components/atoms/Text";
import { useUsers } from "@/modules/dashboard/hooks/usegetAllUsers ";
import { useTranslations } from "next-intl";

export default function Page() {
  const t = useTranslations("dashboard.GetAllUsers");
  const { data: users, isLoading } = useUsers();

  const [currentPage, setCurrentPage] = useState(1);

  const usersPerPage = 5;

  const usersData = users ?? [];

  const startIndex = (currentPage - 1) * usersPerPage;
  const endIndex = startIndex + usersPerPage;

  const paginatedUsers = usersData.slice(startIndex, endIndex);

  const totalPages = Math.ceil(usersData.length / usersPerPage);


  if (isLoading) {
    return <div>{t("loading")}</div>;
  }

  return (
    <div>
      <UsersHeader
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <UsersTable users={paginatedUsers} startIndex={startIndex} />

      <div className="flex justify-between items-center mt-6">
        <Text className="text-sm text-gray-500">
          {t("showing", {
            from: startIndex + 1,
            to: Math.min(endIndex, usersData.length),
            total: usersData.length,
          })}
        </Text>

        <div className="flex gap-2">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="border rounded px-3 py-1"
          >
            {"<"}
          </button>

          <button className="border rounded px-3 py-1 ds-bg ds-border-primary ds-outline-primary ds-text-primary">
            {currentPage}
          </button>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="border rounded px-3 py-1"
          >
            {">"}
          </button>
        </div>
      </div>
    </div>
  );
}
