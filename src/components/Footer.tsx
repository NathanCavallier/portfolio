'use client'

import { profile } from '@/data/portfolio'
import { FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-accent">Nathan Imogo</span>
          <span className="text-muted font-mono text-xs ml-2">{t('hero.role')}</span>
        </div>

        <p className="text-xs font-mono text-muted text-center">
          Fait avec Next.js | Firebase | Metz, France
        </p>

        <div className="flex items-center gap-4">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-muted hover:text-white transition-colors"
          >
            <FaLinkedin className="inline mr-1" />
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="text-xs font-mono text-muted hover:text-white transition-colors"
          >
            <FaEnvelope className="inline mr-1" />
            Email
          </a>
          <span className="text-xs font-mono text-muted">
            © {new Date().getFullYear()} Nathan Imogo
          </span>
        </div>
      </div>
    </footer>
  )
}
