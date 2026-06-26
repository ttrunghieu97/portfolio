/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      "media2.dev.to",
      "tckh.daihoctantrao.edu.vn",
      "ijeecs.iaescore.com",
      "etasr.com",
      "pub.mdpi-res.com",
      "tapchinongnghiep.vn",
      "hnuejs.edu.vn",
      "placehold.co",
    ].map((hostname) => ({ protocol: "https", hostname })),
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy-Report-Only", value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' https: data:; font-src 'self'; connect-src 'self' https:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'" },
        ],
      },
    ];
  },
};

export default nextConfig;
