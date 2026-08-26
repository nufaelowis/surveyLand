import React from "react";
import ThemeProvider from "./ThemeProvider";
import ReactQueryProvider from "./ReactQueryProvider";
import { ProfileProvider } from "./ProfileProvider";
interface Props {
  children: React.ReactNode;
}
export default function AppProviders({ children }: Props) {
  return (
    <ThemeProvider>
      <ReactQueryProvider>
        <ProfileProvider>{children}</ProfileProvider>
      </ReactQueryProvider>
    </ThemeProvider>
  );
}
