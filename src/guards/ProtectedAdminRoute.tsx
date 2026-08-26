"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AuthService } from "@/services/authService";
import Title from "@/shared/components/atoms/Title";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/atoms/Button";
import Link from "next/link";

export default function ProtectedAdminRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const t = useTranslations();

  useEffect(() => {
    if (!AuthService.isAuthenticated()) {
      router.replace("/sign-in");
    }
  }, [router]);
  if (AuthService.getRole() !== "ADMIN") {
    return (
      <div className="min-h-screen ds-bg-alt flex items-center justify-center p-4">
        <div className="ds-bg rounded-3xl shadow-md p-12 flex flex-col items-center gap-6 max-w-lg w-full text-center">
          <Title size="lg" variant="primary">
            {t("auth.get-profile.sorry")}
          </Title>
          <Link href="/">
            <Button size="sm" variant="primary" className="w-48 h-12 mt-2">
              {t("auth.get-profile.button")}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
