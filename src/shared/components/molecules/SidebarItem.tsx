"use client";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type Props = {
  label: string;
  href: string;
  icon: ReactNode;
  collapsed?: boolean;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
};

export default function SidebarItem({
  label,
  href,
  icon,
  collapsed,
  className,
  onClick,
}: Props) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      onClick={onClick}
      href={href}
      title={collapsed ? label : undefined}
      className={cn(
        "group flex items-center gap-3 px-3 py-2 mb-1 rounded-lg transition-colors duration-150",
        collapsed && "justify-center",
        active
          ? "ds-bg-primary-300 ds-text-alt font-semibold"
          : "ds-text-secondary hover:bg-gray-100 dark:hover:bg-gray-800 hover:ds-text-primary",
      )}
    >
      <span
        className={cn(
          "text-xl shrink-0 transition-colors duration-150",
          active
            ? "ds-text-alt"
            : "ds-text-secondary group-hover:ds-text-primary",
        )}
      >
        {icon}
      </span>
      {!collapsed && (
        <span className={cn("text-sm font-medium truncate", className)}>
          {label}
        </span>
      )}
    </Link>
  );
}
