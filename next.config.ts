import type { NextConfig } from 'next'
import { createSecurityHeaders } from './lib/security/headers'

const development = process.env.NODE_ENV === 'development'
const cspMode =
  process.env.SECURITY_CSP_REPORT_ONLY === '1' ? 'report-only' : 'enforce'

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: createSecurityHeaders({ development, mode: cspMode }),
      },
    ]
  },
}

export default nextConfig
