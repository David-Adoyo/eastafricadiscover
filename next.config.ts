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
  // Off so unknown URLs under the catch-all route return a real 404 status
  // (with partial prefetching the shell streams first and the status stays 200).
  partialPrefetching: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests" },
        ],
      },
    ];
  },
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
