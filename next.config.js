/** @type {import('next').NextConfig} */
const nextConfig = {
  // remove reactCompiler to avoid issues
  // reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
