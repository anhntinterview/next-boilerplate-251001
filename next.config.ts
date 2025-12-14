import bundleAnalyzer from "@next/bundle-analyzer";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const isLocalBuild =
  process.env.NEXT_PUBLIC_PLAYWRIGHT === "true" ||
  process.env.LOCAL_BUILD === "true";

const nextConfig: NextConfig = {
  output: isLocalBuild ? undefined : "standalone",
};

const withNextIntl = createNextIntlPlugin({
  experimental: {
    createMessagesDeclaration: "./src/messages/en.json",
  },
});

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

export default withBundleAnalyzer(withNextIntl(nextConfig));
