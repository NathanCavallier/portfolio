'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { hobbies } from '@/data/hobbies'
import FadeUp from '@/components/ui/FadeUp'

export default function Hobbies() {
  const { t } = useTranslation()

  return (
    <section id="personnalite" className="chakra-section py-24">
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
              className="chakra-card group relative overflow-hidden rounded-2xl border border-border/50 hover:border-accent/30 transition-all duration-300 h-64"
            >
              {/* Background image */}
              <Image
                src={hobby.image}
                alt={hobby.label}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

              {/* Content */}
              <div className="relative z-10 flex flex-col justify-end h-full p-6">
                <hobby.icon className="text-2xl mb-2 text-accent drop-shadow-lg" />
                <h3 className="font-display font-bold text-white text-lg mb-1 drop-shadow-md">{hobby.label}</h3>
                <p className="text-sm text-white/80 leading-relaxed drop-shadow-sm">{hobby.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
