/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 🔥 ESTO ES CRUCIAL:
  // Le dice a Next.js que compile el paquete 'ui' (o como se llame en su package.json)
  transpilePackages: ["@repo/ui"],
  async rewrites() {
    return [
      {
        source: '/capital',
        destination: `http://localhost:3001/capital`,
      },
      {
        source: '/capital/:path*',
        destination: `http://localhost:3001/capital/:path*`,
      },
      {
        source: '/benefits',
        destination: `http://localhost:3002/benefits`,
      },
      {
        source: '/benefits/:path*',
        destination: `http://localhost:3002/benefits/:path*`,
      },
    ]
  },
}

module.exports = nextConfig