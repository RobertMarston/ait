import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    // Staging hygiene: keep the workers.dev staging deployment out of search
    // indexes. Remove (or gate behind an env check) when promoting to a real
    // production domain.
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
