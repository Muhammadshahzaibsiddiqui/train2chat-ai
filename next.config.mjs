/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: process.env.BASEPATH,
  experimental: {
    serverComponentsExternalPackages: ["@xenova/transformers"],
  },
}

export default nextConfig
