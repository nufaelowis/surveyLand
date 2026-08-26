"use client";

import { useUsers } from "@/modules/dashboard/hooks/usegetAllUsers ";
import Button from "@/shared/components/atoms/Button";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import Image from "next/image";
import { avatar } from "@/assets/images/images";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

export default function EditRoleBody() {
  const t = useTranslations("dashboard.editRole");
  const { data: users, isPending } = useUsers();
  const SelectedUser = useMemo(() => {
    return users?.find((user) => {
      return user.id === sessionStorage.getItem("editUserId");
    });
  }, [users]);
  const verifyValue = SelectedUser?.isEmailVerified
    ? t("verified")
    : t("notVerified");
  const formattedDate = SelectedUser?.createdAt
    ? new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "Africa/Cairo",
      })
        .format(new Date(SelectedUser?.createdAt))
        .replace(",", " -")
    : "";
  const columns = [t("name"), t("email"), t("emailStatus"), t("joinDate")];
  const columnsValue = [
    SelectedUser?.name,
    SelectedUser?.email,
    verifyValue,
    formattedDate,
  ];
  const userInfo = {
    [columns[0]]: columnsValue[0],
    [columns[1]]: columnsValue[1],
    [columns[2]]: columnsValue[2],
    [columns[3]]: columnsValue[3],
  };
  const [role, setRole] = useState(SelectedUser?.role);
  return (
    <div>
      {isPending ? (
        t("loading")
      ) : !SelectedUser ? (
        t("noUser")
      ) : (
        <div className="w-full flex justify-center">
          <div className="w-fit max-w-5xl flex flex-col gap-5">
            {/* User Information And Role Management */}
            <div className="w-full flex flex-col lg:flex-row justify-center gap-5">
              {/* User Information */}
              <div className="ds-bg rounded-md ds-border-secondary px-6 py-5 flex flex-col gap-6">
                <Title size="md" variant="primary" className="font-medium">
                  {t("userInfo")}
                </Title>
                <div className="flex flex-col lg:flex-row gap-5">
                  <Image
                    src={SelectedUser.image || avatar}
                    alt={SelectedUser.name}
                    width={80}
                    height={80}
                    className="h-15 w-15 lg:h-20 lg:w-20 rounded-full object-cover border border-gray-100"
                  />

                  <div className="flex flex-col gap-5">
                    {Object.entries(userInfo).map(([key, value], index) => (
                      <div
                        key={index}
                        className="min-w-0 flex flex-row items-center gap-3 lg:gap-5"
                      >
                        <Text
                          size="sm"
                          variant="secondary"
                          className="w-20 font-medium"
                        >
                          {key}
                        </Text>
                        <Text
                          size="sm"
                          variant="dark"
                          className="flex-1 min-w-0 break-all whitespace-normal font-medium"
                        >
                          {value}
                        </Text>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Role Management */}
              <div className="ds-bg rounded-md ds-border-secondary px-7 py-3 flex flex-col gap-3">
                <Title size="md" variant="primary" className="font-medium">
                  {t("roleManagement")}
                </Title>
                <Text size="sm" variant="dark" className="font-medium">
                  {t("currentRole")}
                </Text>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-60 lg:w-95 h-10 ds-border-secondary rounded-md px-2"
                >
                  <option value="USER">{t("user")}</option>
                  <option value="EDITOR">{t("editor")}</option>
                  <option value="ADMIN">{t("admin")}</option>
                </select>
              </div>
            </div>
            {/* Buttons */}
            <div className="ds-bg rounded-md ds-border-secondary px-4 py-6 flex flex-row justify-between items-center gap-2">
              <Button
                onClick={() => setRole(SelectedUser?.role)}
                variant="outline1"
                size="sm"
                className="w-25 h-9 font-bold ds-border-sm"
              >
                {t("cancel")}
              </Button>
              <Button size="sm" variant="primary" className="w-25 h-9">
                {t("save")}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
