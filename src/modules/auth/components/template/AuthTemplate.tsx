import React from "react";

export default function AuthTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="ds-bg h-screen pt-20">{children}</div>;
}
