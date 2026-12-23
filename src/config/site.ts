const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
const defaultOrigin = basePath ? `https://metisarch.github.io${basePath}` : 'https://metisarch.github.io/metisarch-site'

export const SITE_CONFIG = {
  name: 'MetisArch',
  url: (process.env.NEXT_PUBLIC_SITE_URL || defaultOrigin).replace(/\/+$/, ''),
  basePath,
  gtmId: 'GTM-5DG74KX2',
  ogImagePath: '/logo.png',
  twitterHandle: '@metisarch',
} as const

export function getAbsoluteUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_CONFIG.url}${normalized === '/' ? '/' : normalized}`
}

export function getAssetUrl(assetPath: string): string {
  const normalized = assetPath.startsWith('/') ? assetPath : `/${assetPath}`
  return `${SITE_CONFIG.url}${normalized}`
}
