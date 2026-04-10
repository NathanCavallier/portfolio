'use client'

import { useTranslation } from 'react-i18next'

export default function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const current = i18n.language?.startsWith('fr') ? 'fr' : 'en'

  const toggle = () => {
    const next = current === 'fr' ? 'en' : 'fr'
    i18n.changeLanguage(next)
    localStorage.setItem('portfolio-lang', next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch language"
      className="w-8 h-8 flex items-center justify-center rounded-lg border border-border/50 text-muted hover:text-foreground hover:border-accent/40 transition-all duration-200 font-mono text-xs font-bold tracking-wider"
    >
      {current === 'fr' ? 'EN' : 'FR'}
    </button>
  )
}
