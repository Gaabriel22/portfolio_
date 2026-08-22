import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { rootMetadata } from '@/lib/seo/metadata'
import './globals.css'

const bricolage = localFont({
  src: './fonts/bricolage-grotesque-latin-400.woff2',
  variable: '--font-bricolage',
  weight: '400',
  display: 'swap',
})

export const metadata: Metadata = rootMetadata

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={bricolage.variable}>
      <body>{children}</body>
    </html>
  )
}
