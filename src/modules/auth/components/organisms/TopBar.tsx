"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/modules/auth/components/atoms/Logo";
import Button from "@/shared/components/atoms/Button";
import { useTranslations } from "next-intl";

export default function TopBar() {
  const pathname = usePathname();
  const t = useTranslations();
  const isAuthPage = pathname === "/sign-in" || pathname === "/sign-up";

  return (
    <div className="ds-bg ds-container mx-auto flex items-center justify-between py-7">
      <Logo />

      {isAuthPage ? (
        <p className="font-normal text-sm leading-6 ds-text-primary">
          {t("auth.topbar.text")}{" "}
          <Link href="/sign-up" className="ds-text-alt font-bold">
            {t("auth.topbar.apply")}
          </Link>
        </p>
      ) : (
        <div className="flex items-center gap-3">
          <Button size="md" tag="link" variant="ghost" href="/sign-in">
            {t("auth.topbar.login")}
          </Button>

          <Button size="md" tag="link" href="/sign-up">
            {t("auth.topbar.signup")}
          </Button>
        </div>
      )}
    </div>
  );
}
