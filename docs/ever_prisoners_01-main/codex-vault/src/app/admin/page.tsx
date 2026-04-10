'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  PlusIcon,
  DocumentTextIcon,
  UsersIcon,
  SparklesIcon,
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
  PencilIcon,
  EyeIcon
} from '@heroicons/react/24/outline'
import { ContentGenerator, ContentValidator, ContentImportExport } from '@/utils/contentGenerator'
import { MultilingualPrison, MultilingualFaction, MultilingualArtifact } from '@/types/multilingual'
import PrisonCreator from '@/components/admin/PrisonCreator'
import FactionCreator from '@/components/admin/FactionCreator'
import ArtifactCreator from '@/components/admin/ArtifactCreator'

// Types pour l'interface admin
type ContentType = 'prison' | 'faction' | 'artifact'
type ViewMode = 'list' | 'create' | 'edit' | 'import' | 'export'

interface AdminState {
  contentType: ContentType
  viewMode: ViewMode
  selectedItem?: any
  newContent?: any
  importData?: string
}

export default function AdminPage() {
  const [state, setState] = useState<AdminState>({
    contentType: 'prison',
    viewMode: 'list'
  })

  // Statistiques fictives (à remplacer par de vraies données)
  const stats = {
    prisons: 48,
    factions: 12,
    artifacts: 15,
    translations: 2 // fr + en
  }

  // Templates de création rapide
  const quickTemplates = {
    prison: [
      { name: 'Prison Temporelle', pillar: 'Chronos', priority: 'Alpha' as const },
      { name: 'Prison Sociale', pillar: 'Polis', priority: 'Beta' as const },
      { name: 'Prison Mentale', pillar: 'Logos', priority: 'Beta' as const }
    ],
    faction: [
      { name: 'Gardiens Temporels', type: 'Gardienne' as const },
      { name: 'Rebelles Libres', type: 'Rebelle' as const },
      { name: 'Neutres Observateurs', type: 'Politique' as const }
    ],
    artifact: [
      { name: 'Clé de Probabilité', type: 'Clé' as const },
      { name: 'Orbe de Vision', type: 'Outil' as const },
      { name: 'Blade Temporelle', type: 'Arme' as const }
    ]
  }

  const handleSaveContent = (type: ContentType, data: Partial<MultilingualPrison | MultilingualFaction | MultilingualArtifact>) => {
    console.log(`Sauvegarde ${type}:`, data)
    // Ici vous pouvez ajouter la logique de sauvegarde vers votre API
    setState({ ...state, viewMode: 'list' })
  }

  const handleCancelCreation = () => {
    setState({ ...state, viewMode: 'list' })
  }

  const createFromTemplate = (templateName: string) => {
    let template: any = null
    
    if (state.contentType === 'prison') {
      const t = quickTemplates.prison.find(p => p.name === templateName)
      if (t) {
        template = ContentGenerator.createPrisonTemplate(
          t.name, 
          t.name.replace('Prison ', 'Prison of '), 
          t.pillar, 
          t.priority
        )
      }
    } else if (state.contentType === 'faction') {
      const t = quickTemplates.faction.find(f => f.name === templateName)
      if (t) {
        template = ContentGenerator.createFactionTemplate(
          t.name,
          t.name,
          t.type
        )
      }
    } else if (state.contentType === 'artifact') {
      const t = quickTemplates.artifact.find(a => a.name === templateName)
      if (t) {
        template = ContentGenerator.createArtifactTemplate(
          t.name,
          t.name,
          t.type
        )
      }
    }

    setState({
      ...state,
      viewMode: 'create',
      newContent: template
    })
  }

  const exportData = () => {
    // Exemple d'export
    const demoData = [ContentGenerator.createPrisonTemplate(
      'Prison Exemple',
      'Example Prison',
      'Chronos'
    )]

    const jsonData = ContentImportExport.exportToJSON(demoData, state.contentType)
    
    const blob = new Blob([jsonData], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `ever-prisoners-${state.contentType}-export.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  // Rendu du créateur approprié selon le type de contenu
  const renderCreator = () => {
    const commonProps = {
      onSave: (data: any) => handleSaveContent(state.contentType, data),
      onCancel: handleCancelCreation,
      initialData: state.newContent
    }

    switch (state.contentType) {
      case 'prison':
        return <PrisonCreator {...commonProps} />
      case 'faction':
        return <FactionCreator {...commonProps} />
      case 'artifact':
        return <ArtifactCreator {...commonProps} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black p-8 space-y-8">
      {/* Header avec statistiques */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent mb-4">
          Administration - Ever Prisoners
        </h1>
        <p className="text-gray-400 text-lg">
          Interface de gestion pour le Codex des Prisonniers Éternels
        </p>
        
        {/* Statistiques */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 max-w-2xl mx-auto">
          <div className="bg-blue-600/20 rounded-lg p-4 border border-blue-500/30">
            <div className="text-2xl font-bold text-blue-400">{stats.prisons}</div>
            <div className="text-blue-300 text-sm">Prisons</div>
          </div>
          <div className="bg-green-600/20 rounded-lg p-4 border border-green-500/30">
            <div className="text-2xl font-bold text-green-400">{stats.factions}</div>
            <div className="text-green-300 text-sm">Factions</div>
          </div>
          <div className="bg-purple-600/20 rounded-lg p-4 border border-purple-500/30">
            <div className="text-2xl font-bold text-purple-400">{stats.artifacts}</div>
            <div className="text-purple-300 text-sm">Artefacts</div>
          </div>
          <div className="bg-amber-600/20 rounded-lg p-4 border border-amber-500/30">
            <div className="text-2xl font-bold text-amber-400">{stats.translations}</div>
            <div className="text-amber-300 text-sm">Langues</div>
          </div>
        </div>
      </motion.div>

      {/* Sélecteur de contenu */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex justify-center space-x-4"
      >
        {[
          { type: 'prison' as const, icon: DocumentTextIcon, label: 'Prisons', color: 'blue' },
          { type: 'faction' as const, icon: UsersIcon, label: 'Factions', color: 'green' },
          { type: 'artifact' as const, icon: SparklesIcon, label: 'Artefacts', color: 'purple' }
        ].map(({ type, icon: Icon, label, color }) => (
          <button
            key={type}
            onClick={() => setState({ ...state, contentType: type, viewMode: 'list' })}
            className={`
              flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300
              ${state.contentType === type 
                ? `bg-${color}-600 text-white shadow-lg shadow-${color}-500/25`
                : `bg-gray-800/50 text-gray-300 hover:bg-${color}-600/20 hover:text-${color}-300`
              }
            `}
          >
            <Icon className="w-5 h-5" />
            {label}
          </button>
        ))}
      </motion.div>

      {/* Interface principale */}
      {state.viewMode === 'create' ? (
        // Mode création avec nos composants dédiés
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {renderCreator()}
        </motion.div>
      ) : (
        // Mode liste/actions rapides
        <>
          {/* Actions Rapides */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gray-900/30 rounded-2xl p-8 border border-gray-800/50"
          >
            <h2 className="text-2xl font-bold text-white mb-6 text-center">
              Actions Rapides - {state.contentType.charAt(0).toUpperCase() + state.contentType.slice(1)}s
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Templates rapides */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <PlusIcon className="w-5 h-5 text-green-400" />
                  Créer depuis un Template
                </h3>
                <div className="space-y-2">
                  {(quickTemplates[state.contentType] || []).map((template, index) => (
                    <button
                      key={index}
                      onClick={() => createFromTemplate(template.name)}
                      className="w-full px-4 py-2 bg-green-600/20 hover:bg-green-600/30 text-green-300 rounded-lg border border-green-600/30 transition-all duration-300 text-left"
                    >
                      {template.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Import/Export */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <ArrowDownTrayIcon className="w-5 h-5 text-blue-400" />
                  Import/Export
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setState({ ...state, viewMode: 'import' })}
                    className="w-full px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 rounded-lg border border-blue-600/30 transition-all duration-300"
                  >
                    <ArrowUpTrayIcon className="w-4 h-4 inline mr-2" />
                    Importer JSON
                  </button>
                  <button
                    onClick={exportData}
                    className="w-full px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 rounded-lg border border-blue-600/30 transition-all duration-300"
                  >
                    <ArrowDownTrayIcon className="w-4 h-4 inline mr-2" />
                    Exporter JSON
                  </button>
                </div>
              </div>

              {/* Gestion */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <PencilIcon className="w-5 h-5 text-purple-400" />
                  Gestion
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setState({ ...state, viewMode: 'create' })}
                    className="w-full px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 rounded-lg border border-purple-600/30 transition-all duration-300"
                  >
                    <PlusIcon className="w-4 h-4 inline mr-2" />
                    Créer Nouveau
                  </button>
                  <button
                    onClick={() => setState({ ...state, viewMode: 'list' })}
                    className="w-full px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 rounded-lg border border-purple-600/30 transition-all duration-300"
                  >
                    <EyeIcon className="w-4 h-4 inline mr-2" />
                    Voir Tous
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Instructions de développement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-r from-gray-900/50 via-gray-800/30 to-gray-900/50 rounded-2xl p-8 border border-gray-800/50"
          >
            <h2 className="text-2xl font-bold text-white mb-6 text-center">
              Guide de Développement
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-blue-400 mb-4">Structure de Données</h3>
                <ul className="text-gray-300 space-y-2 text-sm">
                  <li>• Contenu multilingue (FR/EN obligatoire)</li>
                  <li>• Identifiants uniques générés automatiquement</li>
                  <li>• Système de versioning intégré</li>
                  <li>• Métadonnées pour l'évolutivité</li>
                  <li>• Validation automatique du contenu</li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-green-400 mb-4">Workflow Recommandé</h3>
                <ul className="text-gray-300 space-y-2 text-sm">
                  <li>1. Utiliser les templates pour la cohérence</li>
                  <li>2. Compléter le contenu FR puis EN</li>
                  <li>3. Valider avant la sauvegarde</li>
                  <li>4. Exporter régulièrement pour backup</li>
                  <li>5. Tester sur l'interface publique</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </div>
  )
}