"use client";

import { useEffect, useState } from "react";
import { ReactNode } from "react";
import DashboardNavbar from "../organisms/DashboardNavbar";
import SideBar from "../organisms/SideBar";
import AdminSidebar from "../organisms/AdminSidebar";
import { AuthService } from "@/services/authService";
import { ROLES } from "@/shared/utils/constants";

interface Props {
  children: ReactNode;
}

export default function DashboardTemplate({ children }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [role, setRole] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading auth state from localStorage (external, non-reactive source) on client mount; this is the documented exception, not a derived-state anti-pattern
    setRole(AuthService.getRole());
    setMounted(true);
  }, []);

  return (
    <div className="flex flex-col w-full min-h-screen ds-bg-alt">
      <DashboardNavbar
        showSidebar
        onSidebarToggle={() => setSidebarOpen((p) => !p)}
      />
      <div className="flex flex-1">
        <div className="flex flex-col h-full sticky top-20 self-start">
          {mounted &&
            (role === ROLES.ADMIN ? (
              <AdminSidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
              />
            ) : (
              <SideBar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
              />
            ))}
        </div>
        <main className="flex-1 min-w-0 pt-20 p-3">{children}</main>
      </div>
    </div>
  );
}
