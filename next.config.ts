import type { NextConfig } from "next";

/** Applied to every route. The site previously set none of these. */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // The gated PDFs live outside /public, so trace them into the serverless
  // bundle for the route that streams them.
  outputFileTracingIncludes: {
    "/api/case-studies/[slug]/pdf": ["./private/case-studies/**"],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Belt and braces: the gated download must never be indexed.
      {
        source: "/api/case-studies/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/schedule-consultation",
        destination: "/schedule-consult",
        permanent: true,
      },
      // The old ungated PDFs are gone; send those URLs to the case study.
      {
        source: "/assets/case-study-rocky-mountain.pdf",
        destination: "/rocky-mountain",
        permanent: true,
      },
      {
        source: "/assets/case-study-blevins.pdf",
        destination: "/blevins",
        permanent: true,
      },
      {
        source: "/assets/case-study-fighting-jays.pdf",
        destination: "/fighting-jays",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
