'use client'

import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { skills } from '@/data/portfolio'
import FadeUp from '@/components/ui/FadeUp'
// imports icones pour les catégories de skills
import { FaCode, FaDatabase, FaServer, FaTools, FaWordpress } from 'react-icons/fa'

export default function Skills() {
  const { t } = useTranslation()

  const categories = [
    { labelKey: 'skills.cat_frontend', key: 'frontend' as const, icon: <FaCode />, color: 'text-accent' },
    { labelKey: 'skills.cat_backend', key: 'backend' as const, icon: <FaServer />, color: 'text-purple-400' },
    { labelKey: 'skills.cat_data', key: 'data' as const, icon: <FaDatabase />, color: 'text-orange-400' },
    { labelKey: 'skills.cat_wordpress', key: 'wordpress' as const, icon: <FaWordpress />, color: 'text-emerald-400' },
  ]

  return (
    <section id="competences" className="py-24 relative bg-bg-card/30">
      <div className="max-w-6xl mx-auto px-6 flex-row"> {/* Alligner horizontalement les icones et les textes */}
        <FadeUp className="mb-16 space-y-3">
          <p className="text-muted font-mono text-sm uppercase tracking-widest">{t('skills.section_label')}</p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground">
            {t('skills.title')} <span className="gradient-text">{t('skills.title_accent')}</span>
          </h2>
        </FadeUp>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map(({ labelKey, key, icon, color }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-border/50 bg-bg-card p-6 space-y-4"
            >
              <div className={`font-mono text-xs uppercase tracking-widest ${color} flex items-center gap-2`}>
                {icon} {t(labelKey)}
              </div>
              <ul className="space-y-2">
                {skills[key].map((skill) => (
                  <li
                    key={skill}
                    className="text-sm text-foreground/80 font-body flex items-center gap-2"
                  >
                    <span className={`w-1 h-1 rounded-full flex-shrink-0 ${color.replace('text-', 'bg-')}`} />
                    {t(`skills.labels.${skill}`, { defaultValue: skill })}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Tools row */}
        <FadeUp delay={0.2} className="mt-6 rounded-2xl border border-border/50 bg-bg-card p-6">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted mb-4">
            <FaTools aria-hidden="true" />
            {t('skills.cat_tools')}
          </p>
          <div className="flex flex-wrap gap-3">
            {skills.tools.map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 text-sm font-body text-foreground/70 border border-border/40 rounded-xl bg-border/5 hover:border-accent/30 hover:text-foreground transition-all"
              >
                {tool}
              </span>
            ))}
          </div>
        </FadeUp>

        {/* Languages */}
        <FadeUp delay={0.3} className="mt-6 grid sm:grid-cols-2 gap-4">
          {skills.languages.map(({ lang, level }) => (
            <div key={lang} className="flex items-center justify-between p-4 rounded-2xl border border-border/50 bg-bg-card">
              <span className="font-display font-semibold text-foreground">{t(`skills.labels.${lang}`, { defaultValue: lang })}</span>
              <span className="text-sm font-mono text-accent">{t(`skills.labels.${level}`, { defaultValue: level })}</span>
            </div>
          ))}
        </FadeUp>
      </div>
    </section>
  )
}
