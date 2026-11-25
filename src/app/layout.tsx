import type { Metadata } from 'next'
import './globals.css'
import Providers from '@/components/providers/Providers'
import { profile } from '@/data/portfolio'

const title = `${profile.name} | ${profile.title}`
const description =
  'Nathan Imogo, développeur full-stack junior à Metz, recherche un emploi en développement logiciel, support applicatif ou automatisation dans le Grand Est et au Luxembourg.'

export const metadata: Metadata = {
  title,
  description,
  keywords: ['développeur junior', 'développeur full-stack', 'support applicatif', 'automatisation', 'Metz', 'Grand Est', 'Luxembourg'],
  authors: [{ name: 'Nathan Imogo' }],
  metadataBase: new URL('https://portfolio.imogo.org'),
  icons: {
    icon: '/thumbnail.png',
    apple: '/thumbnail.png',
  },
  openGraph: {
    title,
    description,
    url: 'https://portfolio.imogo.org',
    siteName: 'Nathan Imogo Portfolio',
    locale: 'fr_FR',
    type: 'website',
    images: [
      {
        url: '/portfolio-preview.png',
        width: 1200,
        height: 630,
        alt: 'Portfolio preview | Nathan Imogo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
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
