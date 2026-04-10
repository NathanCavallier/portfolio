'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BookOpenIcon,
  EyeIcon,
  CogIcon,
  FireIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  InformationCircleIcon,
  StarIcon
} from '@heroicons/react/24/outline'
import WYSIWYGEditor from './WYSIWYGEditor'

interface NarrativeChapter {
  id: number
  title: string
  act: 1 | 2 | 3
  actTitle: string
  objective: string
  gameplayNarration: string
  content?: {
    fr: string
    en: string
  }
  completed: boolean
}

interface NarrativePlannerProps {
  prisonName: string
  narrativeData: NarrativeChapter[]
  onChange: (chapters: NarrativeChapter[]) => void
  prisonType: 'majeure' | 'secondaire' | 'mineure'
}

const NARRATIVE_TEMPLATE: NarrativeChapter[] = [
  // ACTE I : L'ÉVEIL (Chapitres 1-3) - La Fissure dans le Monde
  {
    id: 1,
    title: "L'Illusion Parfaite",
    act: 1,
    actTitle: "L'Éveil - La Fissure dans le Monde",
    objective: "Présenter la prison comme un monde fonctionnel et désirable. Montrer la 'beauté apparente' de la cage. Le protagoniste est un habitant intégré qui croit au système.",
    gameplayNarration: "Tutoriel, quête quotidienne, participation à un rituel social.",
    completed: false
  },
  {
    id: 2,
    title: "La Fissure",
    act: 1,
    actTitle: "L'Éveil - La Fissure dans le Monde",
    objective: "L'incident déclencheur. Le protagoniste est témoin d'une anomalie, d'un 'bug' dans la réalité qui contredit tout ce qu'il sait. Le doute s'installe.",
    gameplayNarration: "Un événement scripté, un dialogue étrange, la découverte d'un objet interdit.",
    completed: false
  },
  {
    id: 3,
    title: "L'Enquête Silencieuse",
    act: 1,
    actTitle: "L'Éveil - La Fissure dans le Monde",
    objective: "Le protagoniste commence à chercher activement d'autres fissures, testant les limites du monde en secret. Il est isolé et risque d'être traité de 'fou'.",
    gameplayNarration: "Phase d'exploration, résolution de petites énigmes, infiltration pour trouver des indices.",
    completed: false
  },
  
  // ACTE II : LA COMPRÉHENSION (Chapitres 4-6) - Les Mécanismes de la Cage
  {
    id: 4,
    title: "La Loi Révélée",
    act: 2,
    actTitle: "La Compréhension - Les Mécanismes de la Cage",
    objective: "Le 'Eurêka !'. Le protagoniste comprend la véritable Loi qui régit la prison. Cette compréhension lui confère son pouvoir contextuel.",
    gameplayNarration: "Une énigme majeure est résolue, débloquant une nouvelle capacité.",
    completed: false
  },
  {
    id: 5,
    title: "La Résistance",
    act: 2,
    actTitle: "La Compréhension - Les Mécanismes de la Cage",
    objective: "Le protagoniste rencontre d'autres Visionnaires ou une faction. Exposition sur l'histoire de la prison, les tentatives d'évasion passées et la nature du Gardien.",
    gameplayNarration: "Hub social, dialogue avec des PNJ clés, apprentissage de l'histoire via des archives interdites.",
    completed: false
  },
  {
    id: 6,
    title: "Le Plan d'Évasion",
    act: 2,
    actTitle: "La Compréhension - Les Mécanismes de la Cage",
    objective: "Le groupe élabore une stratégie pour s'échapper. Le plan doit viser le cœur du système : subvertir la Loi, affronter le Gardien, ou détruire le mécanisme de contrôle.",
    gameplayNarration: "Quête de préparation, collecte d'artefacts, planification stratégique.",
    completed: false
  },
  
  // ACTE III : LA CONFRONTATION (Chapitres 7-9) - Le Prix de la Liberté
  {
    id: 7,
    title: "La Subversion",
    act: 3,
    actTitle: "La Confrontation - Le Prix de la Liberté",
    objective: "Mettre le plan à exécution. L'assaut final, le grand rituel inversé, le hack du système. Le monde de la prison commence à se déliter.",
    gameplayNarration: "Le 'donjon final', une séquence d'action ou d'infiltration à grande échelle.",
    completed: false
  },
  {
    id: 8,
    title: "Le Gardien et la Tentation",
    act: 3,
    actTitle: "La Confrontation - Le Prix de la Liberté",
    objective: "La confrontation avec le Gardien. Il incarne la philosophie de la prison et tente de convaincre le héros que la liberté est un fardeau.",
    gameplayNarration: "Combat de boss avec des mécaniques uniques, ou un duel philosophique/un choix de dialogue crucial.",
    completed: false
  },
  {
    id: 9,
    title: "Le Sacrifice et la Porte",
    act: 3,
    actTitle: "La Confrontation - Le Prix de la Liberté",
    objective: "La résolution. Pour s'échapper, un sacrifice final est nécessaire, directement lié à la thématique de la prison.",
    gameplayNarration: "Une dernière énigme morale ou un choix lourd de conséquences. Cinématique de fin.",
    completed: false
  }
]

const getActIcon = (act: number) => {
  switch (act) {
    case 1: return EyeIcon
    case 2: return CogIcon  
    case 3: return FireIcon
    default: return BookOpenIcon
  }
}

const getActColor = (act: number) => {
  switch (act) {
    case 1: return "text-blue-400 border-blue-500/50"
    case 2: return "text-purple-400 border-purple-500/50"
    case 3: return "text-red-400 border-red-500/50"
    default: return "text-gray-400 border-gray-500/50"
  }
}

const getPriorityInfo = (type: string) => {
  switch (type) {
    case 'majeure':
      return { 
        chapters: '7-10 chapitres', 
        priority: 'Priorité Haute', 
        color: 'text-red-400',
        description: 'Focus principal - Arc complet'
      }
    case 'secondaire':
      return { 
        chapters: '3-5 chapitres', 
        priority: 'Priorité Moyenne', 
        color: 'text-yellow-400',
        description: 'Prison significative - Arc partiel'
      }
    case 'mineure':
      return { 
        chapters: '1-2 chapitres', 
        priority: 'Priorité Basse', 
        color: 'text-gray-400',
        description: 'Donjon/Zone - Arc minimal'
      }
    default:
      return { 
        chapters: '7-10 chapitres', 
        priority: 'Non défini', 
        color: 'text-gray-400',
        description: ''
      }
  }
}

export default function NarrativePlanner({ prisonName, narrativeData, onChange, prisonType }: NarrativePlannerProps) {
  const [expandedChapter, setExpandedChapter] = useState<number | null>(null)
  const [currentAct, setCurrentAct] = useState<number | null>(null)
  
  const priorityInfo = getPriorityInfo(prisonType)
  
  // Initialiser avec le template si pas de données
  const chapters = narrativeData.length > 0 ? narrativeData : NARRATIVE_TEMPLATE

  const updateChapter = (chapterId: number, field: string, value: any) => {
    const updatedChapters = chapters.map(chapter => 
      chapter.id === chapterId ? { ...chapter, [field]: value } : chapter
    )
    onChange(updatedChapters)
  }

  const updateChapterContent = (chapterId: number, lang: 'fr' | 'en', value: string) => {
    const updatedChapters = chapters.map(chapter => {
      if (chapter.id === chapterId) {
        return {
          ...chapter,
          content: {
            fr: chapter.content?.fr || '',
            en: chapter.content?.en || '',
            [lang]: value
          }
        }
      }
      return chapter
    })
    onChange(updatedChapters)
  }

  const toggleChapterCompletion = (chapterId: number) => {
    updateChapter(chapterId, 'completed', !chapters.find(c => c.id === chapterId)?.completed)
  }

  const groupedChapters = chapters.reduce((acc, chapter) => {
    if (!acc[chapter.act]) {
      acc[chapter.act] = []
    }
    acc[chapter.act].push(chapter)
    return acc
  }, {} as Record<number, NarrativeChapter[]>)

  const getProgressForAct = (act: number) => {
    const actChapters = groupedChapters[act] || []
    const completed = actChapters.filter(c => c.completed).length
    return { completed, total: actChapters.length, percentage: (completed / actChapters.length) * 100 }
  }

  return (
    <div className="space-y-6">
      {/* En-tête avec informations sur la prison */}
      <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
              <BookOpenIcon className="w-8 h-8 text-blue-400" />
              Structure Narrative
            </h2>
            <h3 className="text-xl text-gray-300 mb-2">{prisonName || "Prison Sans Nom"}</h3>
            <div className="flex items-center gap-4">
              <span className={`text-sm font-medium ${priorityInfo.color}`}>
                {priorityInfo.priority}
              </span>
              <span className="text-sm text-gray-400">
                {priorityInfo.chapters}
              </span>
              <span className="text-sm text-gray-500">
                {priorityInfo.description}
              </span>
            </div>
          </div>
          <div className="bg-amber-900/20 rounded-lg p-3 border border-amber-500/30">
            <InformationCircleIcon className="w-5 h-5 text-amber-400 mb-1" />
            <p className="text-xs text-amber-200 max-w-xs">
              Structure universelle en 9 étapes pour garantir une narration cohérente et complète.
            </p>
          </div>
        </div>

        {/* Barre de progression globale */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Progression Narrative</span>
            <span className="text-gray-400">
              {chapters.filter(c => c.completed).length} / {chapters.length} chapitres
            </span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 via-purple-500 to-red-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(chapters.filter(c => c.completed).length / chapters.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Actes et chapitres */}
      {[1, 2, 3].map(actNumber => {
        const actChapters = groupedChapters[actNumber] || []
        const progress = getProgressForAct(actNumber)
        const ActIcon = getActIcon(actNumber)
        const isExpanded = currentAct === actNumber

        return (
          <motion.div 
            key={actNumber}
            className="bg-gray-900/30 rounded-lg border border-gray-800/50"
            layout
          >
            {/* En-tête de l'acte */}
            <button
              onClick={() => setCurrentAct(isExpanded ? null : actNumber)}
              className="w-full p-4 text-left hover:bg-gray-800/30 rounded-lg transition-colors flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <ActIcon className={`w-6 h-6 ${getActColor(actNumber).split(' ')[0]}`} />
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Acte {actNumber}: {actChapters[0]?.actTitle.split(' - ')[1]}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {progress.completed}/{progress.total} chapitres - {Math.round(progress.percentage)}%
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-16 bg-gray-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      actNumber === 1 ? 'bg-blue-500' : 
                      actNumber === 2 ? 'bg-purple-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${progress.percentage}%` }}
                  />
                </div>
                {isExpanded ? <ChevronUpIcon className="w-5 h-5 text-gray-400" /> : <ChevronDownIcon className="w-5 h-5 text-gray-400" />}
              </div>
            </button>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 space-y-4">
                    {actChapters.map(chapter => {
                      const isChapterExpanded = expandedChapter === chapter.id
                      
                      return (
                        <div key={chapter.id} className="bg-gray-800/30 rounded-lg border border-gray-700/30">
                          {/* En-tête du chapitre */}
                          <div className="p-4">
                            <div className="flex items-center justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <button
                                  onClick={() => toggleChapterCompletion(chapter.id)}
                                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                                    chapter.completed 
                                      ? 'bg-green-500 border-green-500 text-white' 
                                      : 'border-gray-500 hover:border-green-500'
                                  }`}
                                >
                                  {chapter.completed && <StarIcon className="w-4 h-4" />}
                                </button>
                                <h4 className="text-lg font-medium text-white">
                                  Chapitre {chapter.id}: {chapter.title}
                                </h4>
                              </div>
                              <button
                                onClick={() => setExpandedChapter(isChapterExpanded ? null : chapter.id)}
                                className="text-gray-400 hover:text-white transition-colors"
                              >
                                {isChapterExpanded ? <ChevronUpIcon className="w-5 h-5" /> : <ChevronDownIcon className="w-5 h-5" />}
                              </button>
                            </div>

                            <div className="space-y-2 text-sm">
                              <div>
                                <span className="text-purple-400 font-medium">Objectif:</span>
                                <p className="text-gray-300 mt-1">{chapter.objective}</p>
                              </div>
                              <div>
                                <span className="text-blue-400 font-medium">Gameplay/Narration:</span>
                                <p className="text-gray-300 mt-1">{chapter.gameplayNarration}</p>
                              </div>
                            </div>
                          </div>

                          {/* Contenu détaillé du chapitre */}
                          <AnimatePresence>
                            {isChapterExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="border-t border-gray-700/50 p-4 space-y-6"
                              >
                                <div>
                                  <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Contenu du Chapitre (FR)
                                  </label>
                                  <WYSIWYGEditor
                                    content={chapter.content?.fr || ''}
                                    onChange={(value) => updateChapterContent(chapter.id, 'fr', value)}
                                    placeholder={`Développez le chapitre "${chapter.title}" en français...`}
                                  />
                                </div>

                                <div>
                                  <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Chapter Content (EN)
                                  </label>
                                  <WYSIWYGEditor
                                    content={chapter.content?.en || ''}
                                    onChange={(value) => updateChapterContent(chapter.id, 'en', value)}
                                    placeholder={`Develop the chapter "${chapter.title}" in English...`}
                                  />
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )
      })}
    </div>
  )
}