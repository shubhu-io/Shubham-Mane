const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export default {
  output: 'export',
  trailingSlash: true,
  basePath,
  pageExtensions: ['page.tsx'],
  images: { unoptimized: true },
  devIndicators: false,
  experimental: { cpus: 3 },
}
