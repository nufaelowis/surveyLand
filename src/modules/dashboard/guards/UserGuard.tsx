"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthService } from "@/services/authService";

export default function UserGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    if (AuthService.getRole() === "ADMIN") {
      router.replace("/admin/dashboard");
    }
  }, [router]);

  return <>{children}</>;
}