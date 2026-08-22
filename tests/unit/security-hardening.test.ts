import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { extname, join, relative } from 'node:path'

import { describe, expect, it } from 'vitest'

import { portfolioContent } from '@/content'
import {
  createContentSecurityPolicy,
  createSecurityHeaders,
} from '@/lib/security/headers'
import { isAllowedPublicUrl } from '@/lib/security/trusted-origins'

const sourceExtensions = new Set(['.js', '.mjs', '.ts', '.tsx'])
const sourceRoots = ['app', 'components', 'content', 'lib']

function collectSourceFiles(path: string): string[] {
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = join(path, entry.name)

    if (entry.isDirectory()) return collectSourceFiles(entryPath)
    return sourceExtensions.has(extname(entry.name)) ? [entryPath] : []
  })
}

const applicationFiles = [
  ...sourceRoots.flatMap(collectSourceFiles),
  'next.config.ts',
]
const applicationSource = applicationFiles.map((path) => ({
  path: relative(process.cwd(), path).replaceAll('\\', '/'),
  source: readFileSync(path, 'utf8'),
}))

describe('static-site security policy', () => {
  it('creates an enforced production CSP without unsafe-eval', () => {
    const policy = createContentSecurityPolicy()

    expect(policy).toContain("default-src 'self'")
    expect(policy).toContain("script-src 'self' 'unsafe-inline'")
    expect(policy).toContain("script-src-attr 'none'")
    expect(policy).toContain("object-src 'none'")
    expect(policy).toContain("base-uri 'self'")
    expect(policy).toContain("frame-ancestors 'none'")
    expect(policy).not.toContain("'unsafe-eval'")
    expect(policy).not.toMatch(/https?:\/\//)
  })

  it('limits development exceptions and supports report-only validation', () => {
    const policy = createContentSecurityPolicy({ development: true })
    const headers = createSecurityHeaders({
      development: true,
      mode: 'report-only',
    })

    expect(policy).toContain("'unsafe-eval'")
    expect(policy).toContain('ws: wss:')
    expect(headers).toContainEqual({
      key: 'Content-Security-Policy-Report-Only',
      value: policy,
    })
    expect(headers.map(({ key }) => key)).not.toContain(
      'Strict-Transport-Security',
    )
  })

  it('sets the complete production header baseline', () => {
    const headers = new Map(
      createSecurityHeaders().map(({ key, value }) => [key, value]),
    )

    expect(headers.get('Strict-Transport-Security')).toBe(
      'max-age=31536000; includeSubDomains',
    )
    expect(headers.get('X-Content-Type-Options')).toBe('nosniff')
    expect(headers.get('Referrer-Policy')).toBe('no-referrer')
    expect(headers.get('X-Frame-Options')).toBe('DENY')
    expect(headers.get('Permissions-Policy')).toContain('camera=()')
    expect(headers.get('Permissions-Policy')).toContain('microphone=()')
    expect(headers.get('Permissions-Policy')).toContain('geolocation=()')
  })

  it('keeps every configured public destination on approved schemes and hosts', () => {
    const links = [
      ...portfolioContent.profile.links,
      ...portfolioContent.projects.flatMap((project) => project.links),
    ]

    expect(links.length).toBeGreaterThan(0)
    for (const link of links) {
      expect(isAllowedPublicUrl(new URL(link.href)), link.href).toBe(true)
    }
  })

  it('contains no prohibited execution, runtime CDN, mixed-content, or secret pattern', () => {
    const findings = applicationSource.flatMap(({ path, source }) => {
      const patterns = [
        /\beval\s*\(/,
        /\bnew\s+Function\s*\(/,
        /document\.write\s*\(/,
        /\.innerHTML\s*=/,
        /(?:src|href)\s*=\s*["'`]http:\/\//,
        /<script[^>]+src=["'`]https?:\/\//i,
        /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
        /\b(?:AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{30,}|sk_live_[A-Za-z0-9]{16,})\b/,
      ]

      return patterns
        .filter((pattern) => pattern.test(source))
        .map((pattern) => `${path}: ${pattern.source}`)
    })

    expect(findings).toEqual([])
  })

  it('constrains the only arbitrary HTML sink to the safe JSON-LD serializer', () => {
    const sinks = applicationSource.filter(({ source }) =>
      source.includes('dangerouslySetInnerHTML'),
    )

    expect(sinks.map(({ path }) => path)).toEqual([
      'components/seo/portfolio-json-ld.tsx',
    ])
    expect(sinks[0].source).toContain('serializeJsonLd(jsonLd)')
  })

  it('keeps environment files out of tracked output', () => {
    const trackedEnvironmentFiles = execFileSync(
      'git',
      ['ls-files', '--', '.env', '.env.*'],
      { encoding: 'utf8' },
    ).trim()

    expect(trackedEnvironmentFiles).toBe('')
  })
})
