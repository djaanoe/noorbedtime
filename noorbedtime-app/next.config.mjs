/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site: `next build` writes plain HTML/JSON/images to ./out,
  // which Cloudflare serves as static assets (see wrangler.jsonc).
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
