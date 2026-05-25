import type {NextConfig} from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    typedRoutes: true,
  },
  // Allow imports from the pnpm workspace packs
  transpilePackages: ['@lore/exoplanets'],
  env: {
    LORE_PACK: process.env.LORE_PACK ?? 'exoplanets',
  },
}

export default nextConfig
