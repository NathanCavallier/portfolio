'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useTranslation } from 'react-i18next'
import { FaArrowLeft, FaExternalLinkAlt, FaCalendarAlt, FaCheckCircle, FaClock } from 'react-icons/fa'

interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  longDescription: string
  stack: string[]
  status: string
  link: string | null
  github: string | null
  featured: boolean
  color: string
  challenges: string[]
  features: string[]
  year: string
}

export default function ProjectDetail({ project }: { project: Project }) {
  const router = useRouter()
  const { t } = useTranslation()
  const statusIcon = project.status === 'Terminé' ? <FaCheckCircle /> : <FaClock />
  const statusLabel = project.status === 'Terminé' ? t('projects.status_done') : t('projects.status_active')

  const longDesc = t(`projects.items.${project.id}.longDescription`, { defaultValue: project.longDescription })
  const features = t(`projects.items.${project.id}.features`, { returnObjects: true, defaultValue: project.features }) as string[]
  const challenges = t(`projects.items.${project.id}.challenges`, { returnObjects: true, defaultValue: project.challenges }) as string[]

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Banner */}
      <section
        className="relative pt-24 pb-16 px-6 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.color}22 0%, transparent 60%)`,
        }}
      >
        <div className="max-w-4xl mx-auto mb-8">
          <button
            onClick={() => router.push('/#projets')}
            className="group flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            {t('project_detail.back')}
          </button>
        </div>

        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium"
              style={{ backgroundColor: `${project.color}20`, color: project.color }}
            >
              {statusIcon}
              {statusLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
              <FaCalendarAlt />
              {project.year}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-3">
            {project.title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
            {t(`projects.items.${project.id}.subtitle`, { defaultValue: project.subtitle })}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-sm font-medium rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
          style={{ backgroundColor: project.color }}
        />
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-6 py-12 space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('project_detail.about')}</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
            {longDesc}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('project_detail.features')}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
              >
                <span
                  className="mt-1 w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: project.color }}
                />
                <span className="text-gray-700 dark:text-gray-300">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('project_detail.challenges')}</h2>
          <div className="space-y-3">
            {challenges.map((challenge, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
              >
                <span className="mt-0.5 text-lg shrink-0" style={{ color: project.color }}>
                  ⚡
                </span>
                <span className="text-gray-700 dark:text-gray-300">{challenge}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-wrap gap-4"
        >
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-transform hover:scale-105"
              style={{ backgroundColor: project.color }}
            >
              <FaExternalLinkAlt />
              {t('project_detail.view_project')}
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold border-2 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-colors"
            >
              {t('project_detail.source_code')}
            </a>
          )}
        </motion.div>
      </section>
    </main>
  )
}
