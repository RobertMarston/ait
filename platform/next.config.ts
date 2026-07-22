import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Staging hygiene: keep the workers.dev staging deployment out of
          // search indexes. Remove (or gate behind an env check) when promoting
          // to a real production domain.
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          // Anti-framing / clickjacking defense (LOW-3). Applied app-wide, and
          // in particular protects /auth/verify, which auto-POSTs the magic-link
          // token on mount — it must never run inside a foreign frame.
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
