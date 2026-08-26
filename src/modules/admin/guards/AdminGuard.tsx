"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthService } from "@/services/authService";

export default function AdminGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    if (AuthService.getRole() !== "ADMIN") {
      router.replace("/dashboard");
    }
  }, [router]);

  return <>{children}</>;
}
