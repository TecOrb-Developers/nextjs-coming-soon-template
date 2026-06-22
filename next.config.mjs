/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Pin the tracing root to this project (avoids picking up parent lockfiles).
  outputFileTracingRoot: import.meta.dirname,
  // Compresses responses and improves Core Web Vitals (good for SEO).
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Security headers — also a soft positive signal for SEO/trust.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
