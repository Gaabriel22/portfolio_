export type ContentSecurityPolicyMode = 'enforce' | 'report-only'

type SecurityHeaderOptions = {
  development?: boolean
  mode?: ContentSecurityPolicyMode
}

const permissionsPolicy = [
  'accelerometer=()',
  'browsing-topics=()',
  'camera=()',
  'geolocation=()',
  'gyroscope=()',
  'magnetometer=()',
  'microphone=()',
  'payment=()',
  'usb=()',
].join(', ')

export function createContentSecurityPolicy({
  development = false,
}: Pick<SecurityHeaderOptions, 'development'> = {}) {
  const scriptSources = [
    "'self'",
    // Next.js static hydration, React Flight and the sanitized JSON-LD payload
    // are emitted inline. There is no user-authored arbitrary script input.
    "'unsafe-inline'",
    ...(development ? ["'unsafe-eval'"] : []),
  ]
  const connectSources = ["'self'", ...(development ? ['ws:', 'wss:'] : [])]
  const directives = [
    `default-src 'self'`,
    `script-src ${scriptSources.join(' ')}`,
    `script-src-attr 'none'`,
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob:`,
    `font-src 'self'`,
    `connect-src ${connectSources.join(' ')}`,
    `media-src 'self'`,
    `manifest-src 'self'`,
    `worker-src 'none'`,
    `frame-src 'none'`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
  ]

  return `${directives.join('; ')};`
}

export function createSecurityHeaders({
  development = false,
  mode = 'enforce',
}: SecurityHeaderOptions = {}) {
  const headers = [
    {
      key:
        mode === 'report-only'
          ? 'Content-Security-Policy-Report-Only'
          : 'Content-Security-Policy',
      value: createContentSecurityPolicy({ development }),
    },
    { key: 'Referrer-Policy', value: 'no-referrer' },
    { key: 'Permissions-Policy', value: permissionsPolicy },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'X-DNS-Prefetch-Control', value: 'off' },
    { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
    { key: 'X-XSS-Protection', value: '0' },
  ]

  if (!development) {
    headers.push({
      key: 'Strict-Transport-Security',
      value: 'max-age=31536000; includeSubDomains',
    })
  }

  return headers
}
