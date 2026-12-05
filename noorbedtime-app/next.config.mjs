/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        // One canonical host: www.noorbedtime.com -> noorbedtime.com
        source: "/:path*",
        has: [{ type: "host", value: "www.noorbedtime.com" }],
        destination: "https://noorbedtime.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
