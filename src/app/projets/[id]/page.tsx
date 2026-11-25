import { projects } from '@/data/portfolio'
import { FaArrowLeft } from 'react-icons/fa'
import ProjectDetail from './ProjectDetail'

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }))
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id)
  if (!project) return { title: 'Projet introuvable' }
  return {
    title: `${project.title} | Nathan Imogo`,
    description: project.description,
  }
}

export default function ProjectPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id)
  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Projet introuvable</h1>
          <a href="/#projets" className="inline-flex items-center gap-2 text-blue-500 hover:underline">
            <FaArrowLeft aria-hidden="true" />
            Retour aux projets
          </a>
        </div>
      </div>
    )
  }

  return <ProjectDetail project={project} />
}
