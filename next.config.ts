/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // `output: "standalone"` is useful if you ever self-host via Docker.
  // Vercel works fine with the default output; leave it commented unless needed.
  // output: "standalone",
};

export default nextConfig;
