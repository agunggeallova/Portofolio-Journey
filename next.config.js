/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/scanner.html",
        destination: "/lab/scanner",
        permanent: true,
      },
      {
        source: "/market.html",
        destination: "/lab/market",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Applied to every route. CSP is deliberately omitted: the Lab pages
        // embed TradingView and pull CoinMarketCap imagery, and a policy loose
        // enough to allow that would protect very little. The other headers
        // below carry real value at no compatibility cost.
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
