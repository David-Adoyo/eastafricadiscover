import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Freshness checks (quality gate, fact rechecks) are evaluated against the build date,
  // so a rebuild/redeploy re-evaluates indexability.
  env: { CONTENT_BUILD_DATE: new Date().toISOString() },
  /* config options here */
  trailingSlash: true,
  async redirects() {
    return [{ source: "/become-a-partner", destination: "/partners/", permanent: true }];
  },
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
};

export default nextConfig;
