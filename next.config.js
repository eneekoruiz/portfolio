const securityHeaders = [
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    // Tabs & Chords listens while you tune or sing, also when opened from the showcase.
    value: 'camera=(), microphone=(self "https://tabsandchords.vercel.app"), geolocation=(), interest-cohort=()',
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingRoot: __dirname,
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  // Old case-study address of the salon, renamed so the URL stays anonymous.
  redirects: async () => [{ source: "/work/ana-peluquera", destination: "/work/salon", permanent: true }],
};

module.exports = nextConfig;
