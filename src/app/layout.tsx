import type { Metadata } from 'next'
import './globals.css'
import Providers from '@/components/providers/Providers'

export const metadata: Metadata = {
  title: 'Nathan Imogo | Développeur Full-Stack',
  description:
    'Portfolio de Nathan Imogo, développeur Full-Stack spécialisé en React.js, Next.js, Node.js et IA embarquée. En recherche de stage et alternance.',
  keywords: ['développeur full-stack', 'React', 'Next.js', 'Node.js', 'Metz', 'stage', 'alternance'],
  authors: [{ name: 'Nathan Imogo' }],
  metadataBase: new URL('https://portfolio.imogo.org'),
  icons: {
    icon: '/thumbnail.png',
    apple: '/thumbnail.png',
  },
  openGraph: {
    title: 'Nathan Imogo | Développeur Full-Stack',
    description: 'Portfolio de Nathan Imogo — React.js | Next.js | Node.js | IA',
    url: 'https://portfolio.imogo.org',
    siteName: 'Nathan Imogo Portfolio',
    locale: 'fr_FR',
    type: 'website',
    images: [
      {
        url: '/portfolio-preview.png',
        width: 1200,
        height: 630,
        alt: 'Portfolio preview — Nathan Imogo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nathan Imogo — Développeur Full-Stack',
    description: 'Portfolio de Nathan Imogo — React.js · Next.js · Node.js · IA',
    images: ['/portfolio-preview.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
