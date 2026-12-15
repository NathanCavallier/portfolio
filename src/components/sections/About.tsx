'use client'

import { useTranslation } from 'react-i18next'
import FadeUp from '@/components/ui/FadeUp'
import { FaMailBulk } from 'react-icons/fa'

export default function About() {
  const { t } = useTranslation()

  return (
    <section id="apropos" className="chakra-section py-24 bg-bg-card/30">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp className="mb-12 space-y-3">
          <p className="text-muted font-mono text-sm uppercase tracking-widest">{t('about.section_label')}</p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground">
            {t('about.title')} <span className="gradient-text">{t('about.title_accent')}</span>
          </h2>
        </FadeUp>

        <FadeUp delay={0.15}>
          <div className="max-w-3xl">
            <div className="chakra-card relative p-8 rounded-3xl border border-border/50 bg-bg-card">
              {/* Accent bar */}
              <div className="chakra-card-accent absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

              <div className="flex items-start gap-4">
                <FaMailBulk className="text-3xl flex-shrink-0 mt-1 text-accent" />
                <div className="space-y-4">
                  <p className="text-foreground text-lg leading-relaxed font-body">
                    {t('about.text')}
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="w-1 h-1 rounded-full bg-accent" />
                    <span className="text-sm font-mono text-accent">{t('about.signature')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
