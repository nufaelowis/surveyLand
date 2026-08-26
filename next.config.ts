import { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https" as const,
        hostname: "survey.afaaqware.com",
      },
      {
        protocol: "https" as const,
        hostname: "pub-0c119b6b44b743258bcfdf8aa340f009.r2.dev",
      },
    ],
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
