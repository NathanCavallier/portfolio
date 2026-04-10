import { projects } from '@/data/portfolio'
import ProjectDetail from './ProjectDetail'
import { FaBackward } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }))
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id)
  if (!project) return { title: 'Projet introuvable' }
  return {
    title: `${project.title} — Nathan Imogo`,
    description: project.description,
  }
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const { t } = useTranslation()
  const project = projects.find((p) => p.id === params.id)
  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('projects.not_found')}</h1>
          <a href="/#projets" className="text-blue-500 hover:underline">
            <FaBackward className="inline mr-1" />
            {t('projects.back_to_projects')}
          </a>
        </div>
      </div>
    )
  }

  return <ProjectDetail project={project} />
}
