"use client";
import { TokenService } from "@/services/tokenService";
import DashboardNavbar from "./DashboardNavbar";
import Navbar from "./Navbar";
import { usePathname } from "next/navigation";
import TopBar from "@/modules/auth/components/organisms/TopBar";

export default function ConditionalNavbar() {
  const pathname = usePathname();
  const isLoggedIn = TokenService.hasToken();

const authRoutes = [
  "/sign-in",
  "/sign-up",
  "/forgot-password",
  "/reset-password",
  "/verify-otp",
];
const isAuthPage = authRoutes.some((route) => pathname.startsWith(route));

if (pathname.startsWith("/dashboard")) return null;
if (isAuthPage) return <TopBar />;

return isLoggedIn ? <DashboardNavbar /> : <Navbar />;
}
