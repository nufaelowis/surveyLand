import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import AppProviders from "@/providers/AppProviders";
import { NextIntlClientProvider } from "next-intl";
import LocalSwitcher from "@/shared/components/atoms/LocalSwitcher";
import { changeLocaleAction } from "@/i18n/locale";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "SurveyLand",
  description: "A survey platform that allows you to create and manage surveys easily.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("font-sans", inter.variable)}
    >
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        <AppProviders>
          <NextIntlClientProvider>
            {children}
            <LocalSwitcher changeLocaleAction={changeLocaleAction} />
          </NextIntlClientProvider>
        </AppProviders>
      </body>
    </html>
  );
}
