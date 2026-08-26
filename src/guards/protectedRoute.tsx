"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AuthService } from "@/services/authService";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    if (!AuthService.isAuthenticated()) {
      router.replace("/sign-in");
    }
  }, [router]);

  return <>{children}</>;
}
