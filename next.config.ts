import type { NextConfig } from "next";
import { DEFAULT_LOCALE } from "./src/shared/i18n/config";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  redirects() {
    return Promise.resolve([
      {
        source: "/",
        destination: `/${DEFAULT_LOCALE}`,
        permanent: false,
      },
    ]);
  },
};

export default nextConfig;
