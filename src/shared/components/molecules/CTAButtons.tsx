"use client";

import { useRouter } from "next/navigation";
import Button from "../atoms/Button";
import { AuthService } from "@/services/authService";

interface Props {
  textB1: string;
  textB2: string;
}

const CTAButtons = ({ textB1, textB2 }: Props) => {
  const router = useRouter();

  const handleCreateSurvey = () => {
    if (AuthService.isAuthenticated()) {
      router.push("/dashboard/create");
    } else {
      router.push("/auth/sign-in?redirect=/dashboard/create");
    }
  };

  const handleSeeHowItWorks = () => {
    document
      .getElementById("how-it-works")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex gap-4 flex-col sm:flex-row items-stretch sm:items-start w-full">
      <Button
        className="h-10 w-full sm:w-auto sm:px-8 font-bold rounded-xl transition-all duration-300 hover:shadow-[var(--shadow-lg)] active:scale-95"
        size="md"
        variant="primary"
        onClick={handleCreateSurvey}>
        {textB1}
      </Button>
      <Button
        className="h-10 w-full sm:w-auto sm:px-8 font-bold rounded-xl transition-all duration-300 hover:bg-[var(--color-primary-200)] active:scale-95"
        size="md"
        variant="outline1"
        onClick={handleSeeHowItWorks}>
        {textB2}
      </Button>
    </div>
  );
};

export default CTAButtons;
