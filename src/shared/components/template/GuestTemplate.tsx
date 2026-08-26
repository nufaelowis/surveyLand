import Button from "../atoms/Button";
import Logo from "../atoms/logo";

import { useTranslations } from "next-intl";

interface Props {
  children: React.ReactNode;
}
export default function GuestTemplate({ children }: Props) {
  const t = useTranslations();
  return (
    <header className="w-full">
      <div className="ds-bg h-20">
        <div className="ds-container flex justify-between items-center h-20">
          <Logo />
          <div className="flex">
            <Button tag="link" href="/sign-in" size="md" variant="ghost">
              {t("homePage.navbar.login")}
            </Button>
            <Button tag="link" href="/sign-up" size="md" variant="primary" className="ds-text-white">
              {t("homePage.navbar.signup")}
            </Button>
          </div>
        </div>
      </div>
      {children}
    </header>
  );
}
