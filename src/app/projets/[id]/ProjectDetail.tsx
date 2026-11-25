'use client'

import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaArrowLeft, FaBolt, FaCalendarAlt, FaCheckCircle, FaClock, FaCode, FaExternalLinkAlt, FaTimes } from 'react-icons/fa'
import type { CodeSnippet } from '@/data/portfolio'

interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  longDescription: string
  stack: string[]
  status: string
  type: string
  link: string | null
  github: string | null
  featured: boolean
  color: string
  challenges: string[]
  features: string[]
  delivery?: string
  year: string
  codeSnippets?: CodeSnippet[]
  images?: string[]
}

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  scolaire: { bg: 'bg-amber-400/10', text: 'text-amber-400', border: 'border-amber-400/30' },
  pro: { bg: 'bg-blue-400/10', text: 'text-blue-400', border: 'border-blue-400/30' },
  entrepreneurial: { bg: 'bg-purple-400/10', text: 'text-purple-400', border: 'border-purple-400/30' },
  personnel: { bg: 'bg-pink-400/10', text: 'text-pink-400', border: 'border-pink-400/30' },
}

export default function ProjectDetail({ project }: { project: Project }) {
  const router = useRouter()
  const { t } = useTranslation()
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  useEffect(() => {
    if (!selectedImage) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedImage(null)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [selectedImage])

  const statusIcon = project.status === 'Terminé' ? <FaCheckCircle /> : <FaClock />
  const statusLabel = project.status === 'Terminé' ? t('projects.status_done') : t('projects.status_active')

  const longDesc = t(`projects.items.${project.id}.longDescription`, { defaultValue: project.longDescription })
  const features = t(`projects.items.${project.id}.features`, { returnObjects: true, defaultValue: project.features }) as string[]
  const challenges = t(`projects.items.${project.id}.challenges`, { returnObjects: true, defaultValue: project.challenges }) as string[]
  const imageCaption = (index: number) =>
    t(`projects.items.${project.id}.images.${index}`, {
      defaultValue: t('project_detail.image_number', { number: index + 1 }),
    })

  const tc = typeColors[project.type]
  const typeLabel = t(`projects.type_${project.type}`, { defaultValue: project.type })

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
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium"
              style={{ backgroundColor: `${project.color}20`, color: project.color }}
            >
              {statusIcon}
              {statusLabel}
            </span>
            {tc && (
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium border ${tc.bg} ${tc.text} ${tc.border}`}>
                {typeLabel}
              </span>
            )}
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
                <FaBolt className="mt-1 shrink-0" style={{ color: project.color }} aria-hidden="true" />
                <span className="text-gray-700 dark:text-gray-300">{challenge}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {project.delivery && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('project_detail.delivery')}</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
              {t(`projects.items.${project.id}.delivery`, { defaultValue: project.delivery })}
            </p>
          </div>
        )}

        {/* Code Snippets */}
        {project.codeSnippets && project.codeSnippets.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <FaCode style={{ color: project.color }} />
              {t('project_detail.code_snippets')}
            </h2>
            <div className="space-y-6">
              {project.codeSnippets.map((snippet, i) => (
                <div key={i} className="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                  <div
                    className="flex items-center justify-between px-4 py-2 text-sm font-mono"
                    style={{ backgroundColor: `${project.color}15`, color: project.color }}
                  >
                    <span>{snippet.label}</span>
                    <span className="text-xs opacity-60">{snippet.language}</span>
                  </div>
                  <pre className="p-4 overflow-x-auto bg-gray-50 dark:bg-gray-900 text-sm leading-relaxed">
                    <code className="text-gray-800 dark:text-gray-200 font-mono whitespace-pre">
                      {snippet.code}
                    </code>
                  </pre>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Images */}
        {project.images && project.images.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{t('project_detail.gallery')}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.images.map((img, i) => (
                <div key={i} className="rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className="group block w-full text-left"
                  >
                    <img
                      src={img}
                      alt={imageCaption(i)}
                      className="w-full h-48 object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  </button>
                  <div className="p-3 bg-gray-50 dark:bg-gray-900 space-y-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {imageCaption(i)}
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={img}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                      >
                        <FaExternalLinkAlt />
                        {t('project_detail.open_image')}
                      </a>
                      {project.id !== 'imuchat' ? (
                        <a
                          href={img}
                          download
                          className="inline-flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                        >
                          <FaExternalLinkAlt />
                          {t('project_detail.download_image')}
                        </a>
                      ) : (
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          {t('project_detail.download_disabled')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {selectedImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-image-title"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-w-5xl w-full max-h-full overflow-hidden rounded-3xl bg-white dark:bg-gray-950 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow-sm transition hover:bg-white dark:bg-gray-900/90 dark:text-white"
                aria-label={t('project_detail.close_image')}
              >
                <FaTimes aria-hidden="true" />
              </button>
              <img
                src={selectedImage}
                alt={imageCaption(project.images?.indexOf(selectedImage) ?? 0)}
                className="w-full max-h-[80vh] object-contain bg-black"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-gray-50 dark:bg-gray-900">
                <span id="project-image-title" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {imageCaption(project.images?.indexOf(selectedImage) ?? 0)}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={selectedImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-gray-300 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-200"
                  >
                    {t('project_detail.open_image_tab')}
                  </a>
                  {project.id !== 'imuchat' ? (
                    <a
                      href={selectedImage}
                      download
                      className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-gray-300 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-200"
                    >
                      {t('project_detail.download_image')}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        )}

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
