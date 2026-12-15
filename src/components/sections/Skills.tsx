'use client'

import type { IconType } from 'react-icons'
import {
  FaBrain, FaBug, FaChartBar, FaClipboardList, FaCloud, FaCode,
  FaDatabase, FaDesktop, FaFileCode, FaHeadset, FaLaptopCode,
  FaMicrochip, FaNetworkWired, FaProjectDiagram, FaServer,
  FaShieldAlt, FaTools, FaUsers, FaWordpress,
} from 'react-icons/fa'
import { useTranslation } from 'react-i18next'
import { skills, spokenLanguages } from '@/data/portfolio'
import FadeUp from '@/components/ui/FadeUp'

const categoryIcons: Record<keyof typeof skills, IconType> = {
  programming: FaCode,
  frontend: FaFileCode,
  backend: FaServer,
  mobileDesktop: FaDesktop,
  databases: FaDatabase,
  cloud: FaCloud,
  devops: FaTools,
  dataBi: FaChartBar,
  ai: FaBrain,
  systems: FaNetworkWired,
  cybersecurity: FaShieldAlt,
  softwareEngineering: FaProjectDiagram,
  qa: FaBug,
  itSupport: FaHeadset,
  industrialIot: FaMicrochip,
  erp: FaClipboardList,
  tools: FaLaptopCode,
  projectManagement: FaClipboardList,
  transferable: FaUsers,
  wordpress: FaWordpress,
}

const skillCategories = Object.keys(skills) as (keyof typeof skills)[]

export default function Skills() {
  const { t } = useTranslation()

  return (
    <section id="competences" className="chakra-section relative bg-bg-card/30 py-24">
      <div className="max-w-6xl mx-auto px-6">
        <FadeUp className="mb-12 space-y-3">
          <p className="text-muted font-mono text-sm uppercase tracking-widest">{t('skills.section_label')}</p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-foreground">
            {t('skills.title')} <span className="gradient-text">{t('skills.title_accent')}</span>
          </h2>
        </FadeUp>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((key) => {
            const Icon = categoryIcons[key]

            return (
              <article key={key} className="chakra-card rounded-2xl border border-border/50 bg-bg-card p-5">
                <h3 className="mb-4 flex items-start gap-2.5 font-display font-bold text-foreground">
                  <Icon aria-hidden="true" className="mt-1 shrink-0 text-accent" />
                  {t(`skills.categories.${key}`)}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {skills[key].map((skill) => (
                    <li key={skill} className="rounded-lg border border-border/40 px-2.5 py-1 text-sm text-foreground/80">
                      {t(`skills.labels.${skill}`, { defaultValue: skill })}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>

        <FadeUp className="mt-6 grid gap-4 sm:grid-cols-2">
          {spokenLanguages.map(({ lang, level }) => (
            <div key={lang} className="chakra-card flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border/50 bg-bg-card p-4">
              <span className="font-display font-semibold text-foreground">{t(`skills.labels.${lang}`, { defaultValue: lang })}</span>
              <span className="text-sm text-accent">{t(`skills.labels.${level}`, { defaultValue: level })}</span>
            </div>
          ))}
        </FadeUp>
      </div>
    </section>
  )
}
