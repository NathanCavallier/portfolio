'use client'

import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { hobbies } from '@/data/portfolio'
import FadeUp from '@/components/ui/FadeUp'

export default function Hobbies() {
  const { t } = useTranslation()

  return (
    <section id="personnalite" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp className="mb-16 space-y-3">
          <p className="text-muted font-mono text-sm uppercase tracking-widest">{t('hobbies.section_label')}</p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground">
            {t('hobbies.title')} <span className="gradient-text">{t('hobbies.title_accent')}</span>
          </h2>
          <p className="text-muted max-w-xl leading-relaxed">{t('hobbies.description')}</p>
        </FadeUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {hobbies.map((hobby, i) => (
            <motion.div
              key={hobby.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group p-6 rounded-2xl border border-border/50 bg-bg-card hover:border-accent/30 transition-all duration-300"
            >
              <hobby.icon className="text-3xl block mb-3 text-accent" />
              <h3 className="font-display font-bold text-foreground text-lg mb-2">{hobby.label}</h3>
              <p className="text-sm text-muted leading-relaxed">{hobby.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
