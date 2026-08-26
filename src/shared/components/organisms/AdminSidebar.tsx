"use client";

import {
  Users,
  ClipboardList,
  ClockCheck,
  ChartPie,
  User,
  LogOut,
  PlusSquare,
  MessageCircleReply,
} from "@/assets/icons/icons";
import { Menu, X, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import SidebarItem from "../molecules/SidebarItem";
import { useTranslations } from "next-intl";
import { useGetProfile } from "@/modules/profile/hooks/useGetProfile";
import { useProfileContext } from "@/providers/ProfileProvider";
import Images from "../atoms/Images";
import { TokenService } from "@/services/tokenService";
import { successAlert } from "@/shared/utils/sweetAlert";
import { cn } from "@/lib/utils";

interface AdminSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const t = useTranslations("dashboard.sidebar");
  const { data } = useGetProfile();
  const { avatarUrl } = useProfileContext();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const handleLogout = () => {
    TokenService.removeToken();
    successAlert(t("loggedOutSuccessfully"));
  };

  const displayImage =
    avatarUrl ??
    (data?.image && !data.image.includes("empty-user") ? data.image : null);

  const menu = [
    {
      label: t("userMagagement"),
      children: [
        { icon: <Users />, label: t("dashboard"), route: "/admin/dashboard" },
        ,
        {
          icon: <ClockCheck />,
          label: t("rolesPermission"),
          route: "/admin/dashboard/manageUsers",
        },
      ],
    },
    {
      label: t("surveyManagement"),
      children: [
        { icon: <ClipboardList />, label: t("allSurveys"), route: "/surveys" },
        {
          icon: <PlusSquare />,
          label: t("createSurvey"),
          route: "/dashboard/create",
        },
        // {
        //   icon: <SquarePen />,
        //   label: t("draftSurveys"),
        //   route: "/surveys?filter=draft",
        // },
        // {
        //   icon: <Send />,
        //   label: t("publishedSurveys"),
        //   route: "/surveys?filter=published",
        // },
        // {
        //   icon: <Lock />,
        //   label: t("closedSurveys"),
        //   route: "/surveys?filter=closed",
        // },
      ],
    },
    {
      label: t("ResponoseManagement"),
      children: [
        {
          icon: <ChartPie />,
          label: t("responses"),
          route: "/dashboard/responses",
        },
        {
          icon: <MessageCircleReply />,
          label: t("allResponses"),
          route: "/admin/dashboard/allResponses",
        },
      ],
    },
  ];

  const content = (collapsedState: boolean, showCloseBtn: boolean) => (
    <>
      <div className="flex-1 min-h-0 flex flex-col">
        <div
          className={cn(
            "p-4 flex ds-bg-form/40",
            collapsedState
              ? "flex-col items-center gap-3"
              : "items-center justify-between",
          )}
        >
          <div
            className={cn(
              "flex items-center gap-3 min-w-0",
              collapsedState && "flex-col",
            )}
          >
            {mounted && displayImage ? (
              <Images
                src={displayImage}
                alt="avatar"
                width={40}
                height={40}
                className="rounded-full object-cover shrink-0"
              />
            ) : (
              <div className="w-10 h-10 rounded-full ds-bg-form flex items-center justify-center shrink-0">
                <UserRound size={20} className="ds-text-secondary" />
              </div>
            )}

            {!collapsedState && (
              <div className="min-w-0">
                <p className="font-semibold ds-text-primary truncate">
                  {data?.name ?? ""}
                </p>
                <p className="text-xs ds-text-alt capitalize truncate">
                  {data?.role ?? ""}
                </p>
              </div>
            )}
          </div>

          {showCloseBtn ? (
            <button
              onClick={onClose}
              className="ds-text-secondary shrink-0 hover:ds-text-primary transition-colors"
              aria-label="Close sidebar"
            >
              <X size={20} />
            </button>
          ) : (
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="ds-text-secondary shrink-0 hover:ds-text-primary transition-colors"
              aria-label={
                collapsedState ? "Expand sidebar" : "Collapse sidebar"
              }
            >
              <Menu size={20} />
            </button>
          )}
        </div>

        <nav className="flex-1 min-h-0 overflow-y-auto mt-4 space-y-4 px-2">
          {menu.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              {!collapsedState && (
                <p className="ds-text-sidebar font-semibold text-xs leading-none px-2 mb-1">
                  {item.label}
                </p>
              )}
              {item.children.map((child) => (
                <SidebarItem
                  key={child?.route}
                  label={child?.label ?? ""}
                  href={child?.route ?? ""}
                  icon={child?.icon}
                  collapsed={collapsedState}
                />
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className="p-3 border-t ds-bg-form/40 space-y-2 shrink-0">
        <SidebarItem
          label={t("profile")}
          href="/profile"
          icon={<User />}
          collapsed={collapsedState}
        />
        <SidebarItem
          onClick={handleLogout}
          label={t("logout")}
          href="/"
          icon={<LogOut color="red" />}
          collapsed={collapsedState}
          className="text-red-500"
        />
      </div>
    </>
  );

  return (
    <>
      {/* Desktop */}
      <aside
        className={cn(
          "hidden md:flex sticky top-20 ds-bg flex-col justify-between transition-all duration-200 h-[calc(100vh-5rem)]",
          collapsed ? "w-20" : "w-60",
        )}
      >
        {content(collapsed, false)}
      </aside>

      {/* Mobile overlay + drawer */}
      <div
        className={`fixed inset-0 z-60 bg-black/40 transition-opacity md:hidden ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed top-0 left-0 z-70 w-72 h-screen ds-bg flex flex-col justify-between transition-transform duration-300 md:hidden
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {content(false, true)}
      </aside>
    </>
  );
}
