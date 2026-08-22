const trustedHttpsHosts = new Set([
  'atlasia-world.vercel.app',
  'github.com',
  'linkedin.com',
  'www.linkedin.com',
])

export const allowedPublicUrlProtocols = ['https:', 'mailto:'] as const

export function isTrustedHttpsHost(hostname: string) {
  return trustedHttpsHosts.has(hostname)
}

export function isAllowedPublicUrl(url: URL) {
  return (
    url.protocol === 'mailto:' ||
    (url.protocol === 'https:' && isTrustedHttpsHost(url.hostname))
  )
}
