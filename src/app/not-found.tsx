"use client";
import "./globals.css";
import dynamic from "next/dynamic";
import Button from "@/shared/components/atoms/Button";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import Link from "next/link";
import { useTranslations } from "next-intl";
const Player = dynamic(
  () => import("@lottiefiles/react-lottie-player").then((mod) => mod.Player),
  { ssr: false },
);

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <div className="flex flex-col items-center justify-center min-h-screen ds-bg-alt">
      <Player
        autoplay
        loop
        src="/assets/lotties/No-Data.json"
        className="w-70 h-70"
      />
      <div className="flex flex-col justify-center items-center">
        <Title className="text-center">{t("title")}</Title>
        <Text className="text-center">{t("text")}</Text>
        <Link href="/">
          <Button variant="primary" size="sm">
            {t("button")}
          </Button>
        </Link>
      </div>
    </div>
  );
}
