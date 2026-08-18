import type { Metadata } from 'next'
import { Bricolage_Grotesque, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  variable: '--font-plex-mono',
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://gabrielamaral.vercel.app'),
  title: 'Gabriel Amaral | Desenvolvedor Full Stack',
  description:
    'Portfólio de Gabriel Amaral, desenvolvedor Full Stack em São Paulo.',
  alternates: {
    canonical: '/',
  },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="pt-BR" className={`${bricolage.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
