import Button from "@/shared/components/atoms/Button";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import React from "react";

export default function DashboardHeader({
  title,
  subtitle,
  hasBtn = false,
}: {
  title: string;
  subtitle: string;
  hasBtn?: boolean;
}) {
  return (
    <div className="flex justify-between items-center w-full!">
      <div className="flex flex-col gap-2">
        <Title size="lg">{title}</Title>
        <Text size="md">{subtitle}</Text>
      </div>
      {hasBtn ? (
        <Button tag="link" href="/create" variant="orange">
          Create Survey
        </Button>
      ) : (
        ""
      )}
    </div>
  );
}
