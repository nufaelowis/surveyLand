"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ListMinus, LogOut, LayoutDashboard } from "@/assets/icons/icons";
import { ChevronDown, UserCircle, UserRound } from "lucide-react";
import { Routes } from "@/shared/utils/routes";
import { cn } from "../../../lib/cn";
import NavIconButton from "../atoms/navbar/NavIconButton";
import DesktopNavLinks from "../molecules/navbar/DesktopNavLinks";
import MobileNavHeader from "../molecules/navbar/MobileNavHeader";
import MobileNavLinks from "../molecules/navbar/MobileNavLinks";
import Button from "../atoms/Button";
import Logo from "../atoms/logo";
import { ThemeToggle } from "@/shared/components/atoms/ThemeButton";
import { useTranslations } from "next-intl";
import { TokenService } from "@/services/tokenService";
import { useGetProfile } from "@/modules/profile/hooks/useGetProfile";
import { useProfileContext } from "@/providers/ProfileProvider";
import Images from "../atoms/Images";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [navDropdownOpen, setNavDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const t = useTranslations();
  const router = useRouter();

  const isAuthed = mounted && TokenService.hasToken();
  const { data } = useGetProfile();
  const { avatarUrl, setAvatarUrl } = useProfileContext();

  const dropdownRoutes = Routes.filter((r) => r.id > 3);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeNavbar = () => {
    setOpen(false);
    setNavDropdownOpen(false);
    setProfileDropdownOpen(false);
  };

  const handleLogout = () => {
    TokenService.removeToken();
    setAvatarUrl(null);
    setProfileDropdownOpen(false);
    router.replace("/");
  };

  const displayImage =
    avatarUrl ??
    (data?.image && !data.image.includes("empty-user") ? data.image : null);

  return (
    <nav
      className={cn(
        "fixed top-0 z-50 h-20 w-full transition-all duration-300",
        isScrolled ? "ds-bg-alt shadow-md" : "ds-bg shadow-sm",
      )}>
      <div
        className={cn(
          "ds-container mx-auto flex items-center justify-between py-2 sm:px-10 md:px-0 md:py-4",
        )}>
        <Logo />

        <DesktopNavLinks
          mainRoutes={Routes}
          dropdownRoutes={dropdownRoutes}
          dropdownOpen={navDropdownOpen}
          toggleDropdown={() => setNavDropdownOpen((p) => !p)}
          closeNavbar={closeNavbar}
        />
        <div className="hidden lg:flex items-center gap-4">
          <ThemeToggle />

          {isAuthed ? (
            <div className="relative">
              <Button
                variant="ghost"
                center={false}
                size="sm"
                onClick={() => setProfileDropdownOpen((p) => !p)}
                className="flex items-center gap-2 hover:opacity-80">
                <span className="text-base font-medium ds-text-primary">
                  {data?.name ?? ""}
                </span>
                {displayImage ? (
                  <Images
                    src={displayImage}
                    alt="avatar"
                    width={32}
                    height={32}
                    className="rounded-full object-cover shrink-0"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full ds-bg-form flex items-center justify-center shrink-0">
                    <UserRound size={16} className="ds-text-secondary" />
                  </div>
                )}
                <ChevronDown
                  size={16}
                  className={`ds-text-secondary transition-transform duration-200 ${profileDropdownOpen ? "rotate-180" : ""}`}
                />
              </Button>

              {profileDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setProfileDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-48 ds-bg ds-rounded-lg ds-shadow-md border border-gray-100 dark:border-gray-700 z-50 overflow-hidden">
                    <Link
                      href="/dashboard"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 ds-text-sm ds-text-secondary hover:ds-bg-form transition-colors">
                      <LayoutDashboard size={16} />
                      Dashboard
                    </Link>
                    <Link
                      href="/profile"
                      onClick={() => setProfileDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 ds-text-sm ds-text-secondary hover:ds-bg-form transition-colors">
                      <UserCircle size={16} />
                      Profile
                    </Link>
                    <div className="h-px ds-bg-form mx-3" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-4 py-3 ds-text-sm text-red-500 hover:bg-red-50 transition-colors">
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              <Button tag="link" href="/sign-in" size="md" variant="ghost">
                {t("homePage.navbar.login")}
              </Button>
              <Button tag="link" href="/sign-up" size="md" variant="primary">
                {t("homePage.navbar.signup")}
              </Button>
            </>
          )}
        </div>
        <div className="lg:hidden">
          <NavIconButton onClick={() => setOpen(true)}>
            <ListMinus size={30} />
          </NavIconButton>
        </div>
      </div>

      {/* Mobile */}
      <div
        className={cn(
          "ds-bg fixed top-0 right-0 z-40 h-screen w-full transition-transform duration-300 lg:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}>
        <MobileNavHeader onClose={closeNavbar} />
        <MobileNavLinks
          mainRoutes={Routes}
          dropdownRoutes={dropdownRoutes}
          dropdownOpen={navDropdownOpen}
          toggleDropdown={() => setNavDropdownOpen((p) => !p)}
          closeNavbar={closeNavbar}
        />
      </div>
    </nav>
  );
}
