'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  UserGroupIcon,
  ShieldCheckIcon,
  FireIcon,
  BoltIcon,
  HeartIcon,
  MagnifyingGlassIcon,
  EyeIcon,
  BuildingLibraryIcon
} from '@heroicons/react/24/outline'

// Types pour les factions
interface Faction {
  id: string
  name: string
  prison: string
  type: 'philosophy' | 'resistance' | 'control' | 'neutral'
  members: number
  influence: 'low' | 'medium' | 'high' | 'critical'
  leader: string
  description: string
  goals: string[]
  methods: string[]
  relationships: { [key: string]: 'allied' | 'neutral' | 'hostile' }
  founded: string
}

// Données des factions basées sur nos prisons
const factionsData: Faction[] = [
  // Prison du Temps - Factions temporelles
  {
    id: 'chronophages',
    name: 'Les Chronophages',
    prison: 'Prison du Temps',
    type: 'philosophy',
    members: 347,
    influence: 'high',
    leader: 'Dévoreur Séquentiel',
    description: 'Faction qui croit que le temps doit être consommé et dominé. Ils accumulent les moments temporels comme des ressources.',
    goals: ['Maîtriser le temps linéaire', 'Accumuler les instants', 'Établir une hiérarchie temporelle'],
    methods: ['Méditation temporelle', 'Collecte d\'instants', 'Manipulation séquentielle'],
    relationships: {
      'Fixistes': 'hostile',
      'Paradoxeurs': 'neutral',
      'Réconciliateurs': 'hostile'
    },
    founded: 'Cycle 847'
  },
  {
    id: 'fixistes',
    name: 'Les Fixistes',
    prison: 'Prison du Temps',
    type: 'control',
    members: 289,
    influence: 'medium',
    leader: 'Gardien de l\'Instant Éternel',
    description: 'Faction qui cherche à figer le temps dans un moment parfait, refusant tout changement.',
    goals: ['Arrêter le flux temporel', 'Préserver l\'instant parfait', 'Éliminer le changement'],
    methods: ['Rituels de stasis', 'Cristallisation temporelle', 'Méditation figée'],
    relationships: {
      'Chronophages': 'hostile',
      'Paradoxeurs': 'hostile',
      'Réconciliateurs': 'neutral'
    },
    founded: 'Instant Zéro'
  },
  {
    id: 'paradoxeurs',
    name: 'Les Paradoxeurs',
    prison: 'Prison du Temps',
    type: 'resistance',
    members: 156,
    influence: 'medium',
    leader: 'Tisseur de Contradictions',
    description: 'Faction qui exploite les paradoxes temporels pour créer des failles dans la prison.',
    goals: ['Créer des paradoxes libérateurs', 'Briser les boucles temporelles', 'Exploiter les failles'],
    methods: ['Création de paradoxes', 'Navigation non-linéaire', 'Manipulation causale'],
    relationships: {
      'Chronophages': 'neutral',
      'Fixistes': 'hostile',
      'Réconciliateurs': 'allied'
    },
    founded: 'Boucle Rétroactive 23'
  },
  {
    id: 'reconciliateurs',
    name: 'Les Réconciliateurs',
    prison: 'Prison du Temps',
    type: 'neutral',
    members: 203,
    influence: 'high',
    leader: 'Sage de l\'Harmonie Temporelle',
    description: 'Faction qui cherche l\'équilibre et la compréhension profonde du temps pour transcender la prison.',
    goals: ['Harmoniser les flux temporels', 'Comprendre la nature du temps', 'Transcender la captivité'],
    methods: ['Méditation cyclique', 'Étude des patterns', 'Dialogue inter-factionnel'],
    relationships: {
      'Chronophages': 'hostile',
      'Fixistes': 'neutral',
      'Paradoxeurs': 'allied'
    },
    founded: 'Synthèse Première'
  },

  // Prison Planétaire - Factions géologiques
  {
    id: 'tectoniques',
    name: 'Les Tectoniques',
    prison: 'Prison Planétaire',
    type: 'resistance',
    members: 892,
    influence: 'critical',
    leader: 'Sismographe Rebelle',
    description: 'Faction qui utilise les mouvements géologiques pour défier l\'ordre établi de la prison planétaire.',
    goals: ['Déclencher des séismes libérateurs', 'Redessiner la géographie', 'Unir les territoires'],
    methods: ['Manipulation tectonique', 'Réseaux souterrains', 'Communication sismique'],
    relationships: {
      'Stratifiés': 'hostile',
      'Érodeurs': 'allied'
    },
    founded: 'Ère Sismique'
  },
  {
    id: 'stratifies',
    name: 'Les Stratifiés',
    prison: 'Prison Planétaire',
    type: 'control',
    members: 534,
    influence: 'high',
    leader: 'Archéologue du Pouvoir',
    description: 'Faction qui maintient l\'ordre par la préservation des strates géologiques et sociales.',
    goals: ['Préserver les strates', 'Maintenir l\'ordre géologique', 'Contrôler les ressources'],
    methods: ['Archivage géologique', 'Surveillance stratigraphique', 'Hiérarchisation territoriale'],
    relationships: {
      'Tectoniques': 'hostile',
      'Érodeurs': 'neutral'
    },
    founded: 'Première Stratification'
  },

  // Prison Onirique - Factions du rêve
  {
    id: 'lucides',
    name: 'Les Lucides',
    prison: 'Prison Onirique',
    type: 'philosophy',
    members: 234,
    influence: 'high',
    leader: 'Éveillé Perpétuel',
    description: 'Faction qui maintient la lucidité dans le monde onirique et cherche l\'éveil authentique.',
    goals: ['Maintenir la conscience', 'Distinguer rêve et réalité', 'Atteindre l\'éveil total'],
    methods: ['Tests de réalité', 'Méditation lucide', 'Cartographie onirique'],
    relationships: {
      'Morphéens': 'hostile',
      'Onironautes': 'allied'
    },
    founded: 'Premier Éveil'
  },
  {
    id: 'morpheens',
    name: 'Les Morphéens',
    prison: 'Prison Onirique',
    type: 'control',
    members: 412,
    influence: 'critical',
    leader: 'Maître du Sommeil Éternel',
    description: 'Faction qui contrôle les rêves et maintient les détenus dans l\'illusion onirique.',
    goals: ['Contrôler les rêves', 'Maintenir l\'illusion', 'Empêcher l\'éveil'],
    methods: ['Manipulation des rêves', 'Induction de cauchemars', 'Brouillage onirique'],
    relationships: {
      'Lucides': 'hostile',
      'Onironautes': 'neutral'
    },
    founded: 'Nuit Originelle'
  },

  // Bibliothèque Interdite - Factions du savoir
  {
    id: 'silencieux',
    name: 'Les Silencieux',
    prison: 'Bibliothèque Interdite',
    type: 'philosophy',
    members: 127,
    influence: 'medium',
    leader: 'Gardien du Silence Absolu',
    description: 'Faction qui croit que la vérité ne peut être atteinte que dans le silence complet.',
    goals: ['Préserver le silence', 'Méditer sur le vide', 'Transcender les mots'],
    methods: ['Vœu de silence', 'Méditation muette', 'Communication gestuelle'],
    relationships: {
      'Compilateurs': 'hostile',
      'Synthétiques': 'neutral'
    },
    founded: 'Silence Primordial'
  },
  {
    id: 'compilateurs',
    name: 'Les Compilateurs',
    prison: 'Bibliothèque Interdite',
    type: 'control',
    members: 298,
    influence: 'high',
    leader: 'Archiviste Suprême',
    description: 'Faction qui accumule et organise toute la connaissance, cherchant le contrôle par l\'information.',
    goals: ['Cataloguer tout savoir', 'Contrôler l\'information', 'Établir la hiérarchie cognitive'],
    methods: ['Classification systématique', 'Surveillance informationnelle', 'Restriction d\'accès'],
    relationships: {
      'Silencieux': 'hostile',
      'Synthétiques': 'allied'
    },
    founded: 'Premier Catalogage'
  }
]

const factionTypes = ['Toutes', 'philosophy', 'resistance', 'control', 'neutral']
const influences = ['Toutes', 'low', 'medium', 'high', 'critical']
const prisons = ['Toutes', 'Prison du Temps', 'Prison Planétaire', 'Prison Onirique', 'Bibliothèque Interdite']

export default function FactionsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('Toutes')
  const [selectedInfluence, setSelectedInfluence] = useState('Toutes')
  const [selectedPrison, setSelectedPrison] = useState('Toutes')

  // Filtrage des factions
  const filteredFactions = factionsData.filter(faction => {
    const matchesSearch = faction.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faction.leader.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesType = selectedType === 'Toutes' || faction.type === selectedType
    const matchesInfluence = selectedInfluence === 'Toutes' || faction.influence === selectedInfluence
    const matchesPrison = selectedPrison === 'Toutes' || faction.prison === selectedPrison

    return matchesSearch && matchesType && matchesInfluence && matchesPrison
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'philosophy': return <EyeIcon className="w-5 h-5" />
      case 'resistance': return <BoltIcon className="w-5 h-5" />
      case 'control': return <ShieldCheckIcon className="w-5 h-5" />
      case 'neutral': return <HeartIcon className="w-5 h-5" />
      default: return <UserGroupIcon className="w-5 h-5" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'philosophy': return 'text-purple-400 bg-purple-400/10 border-purple-400/20'
      case 'resistance': return 'text-red-400 bg-red-400/10 border-red-400/20'
      case 'control': return 'text-blue-400 bg-blue-400/10 border-blue-400/20'
      case 'neutral': return 'text-green-400 bg-green-400/10 border-green-400/20'
      default: return 'text-gray-400'
    }
  }

  const getInfluenceColor = (influence: string) => {
    switch (influence) {
      case 'low': return 'text-gray-400 bg-gray-400/10 border-gray-400/20'
      case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'
      case 'high': return 'text-orange-400 bg-orange-400/10 border-orange-400/20'
      case 'critical': return 'text-red-400 bg-red-400/10 border-red-400/20'
      default: return 'text-gray-400'
    }
  }

  const getRelationshipIcon = (relationship: string) => {
    switch (relationship) {
      case 'allied': return '🤝'
      case 'hostile': return '⚔️'
      case 'neutral': return '🤷'
      default: return '❓'
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'philosophy': return 'Philosophique'
      case 'resistance': return 'Résistance'
      case 'control': return 'Contrôle'
      case 'neutral': return 'Neutre'
      default: return type
    }
  }

  const getInfluenceLabel = (influence: string) => {
    switch (influence) {
      case 'low': return 'Faible'
      case 'medium': return 'Moyenne'
      case 'high': return 'Élevée'
      case 'critical': return 'Critique'
      default: return influence
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          Atlas des Factions
        </h1>
        <p className="text-gray-400 text-lg">
          Exploration des {factionsData.length} groupements et alliances à travers les Prisons-Royaumes
        </p>
      </div>

      {/* Filtres et Recherche */}
      <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800/50">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Recherche */}
          <div className="lg:col-span-2">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher par nom, leader ou description..."
                className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Filtre Type */}
          <div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
              aria-label="Filtrer par type de faction"
            >
              {factionTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'Toutes' ? 'Toutes' : getTypeLabel(type)}
                </option>
              ))}
            </select>
          </div>

          {/* Filtre Influence */}
          <div>
            <select
              value={selectedInfluence}
              onChange={(e) => setSelectedInfluence(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
              aria-label="Filtrer par niveau d'influence"
            >
              {influences.map(influence => (
                <option key={influence} value={influence}>
                  {influence === 'Toutes' ? 'Toutes' : getInfluenceLabel(influence)}
                </option>
              ))}
            </select>
          </div>

          {/* Filtre Prison */}
          <div>
            <select
              value={selectedPrison}
              onChange={(e) => setSelectedPrison(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
              aria-label="Filtrer par prison"
            >
              {prisons.map(prison => (
                <option key={prison} value={prison}>{prison}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Résultats */}
        <div className="mt-4 text-sm text-gray-400">
          {filteredFactions.length} faction(s) trouvée(s)
        </div>
      </div>

      {/* Liste des Factions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredFactions.map((faction, index) => (
          <motion.div
            key={faction.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-gray-900/30 rounded-xl p-6 border border-gray-800/50 hover:border-gray-700/70 transition-all duration-300"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  {getTypeIcon(faction.type)}
                  {faction.name}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                  <BuildingLibraryIcon className="w-4 h-4" />
                  <span>{faction.prison}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className={`px-2 py-1 text-xs rounded-full border ${getTypeColor(faction.type)}`}>
                  {getTypeLabel(faction.type)}
                </span>
                <span className={`px-2 py-1 text-xs rounded-full border ${getInfluenceColor(faction.influence)}`}>
                  {getInfluenceLabel(faction.influence)}
                </span>
              </div>
            </div>

            {/* Leader et Membres */}
            <div className="mb-4 p-3 bg-gray-800/30 rounded-lg border border-gray-700/30">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-blue-400">Leader</span>
                <span className="text-xs text-gray-400">{faction.members} membres</span>
              </div>
              <p className="text-sm text-gray-300">{faction.leader}</p>
              <p className="text-xs text-gray-500 mt-1">Fondée: {faction.founded}</p>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
              {faction.description}
            </p>

            {/* Objectifs */}
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-green-400 mb-2">Objectifs</h4>
              <ul className="space-y-1">
                {faction.goals.slice(0, 2).map((goal, idx) => (
                  <li key={idx} className="text-xs text-gray-400 flex items-start gap-2">
                    <span className="text-green-400 mt-0.5">•</span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Méthodes */}
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-yellow-400 mb-2">Méthodes</h4>
              <div className="flex flex-wrap gap-1">
                {faction.methods.slice(0, 3).map(method => (
                  <span
                    key={method}
                    className="px-2 py-1 text-xs bg-yellow-400/10 text-yellow-300 rounded-full border border-yellow-400/20"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>

            {/* Relations */}
            {Object.keys(faction.relationships).length > 0 && (
              <div>
                <h4 className="text-sm font-semibold text-orange-400 mb-2">Relations</h4>
                <div className="space-y-1">
                  {Object.entries(faction.relationships).slice(0, 2).map(([factionName, relationship]) => (
                    <div key={factionName} className="flex items-center justify-between text-xs">
                      <span className="text-gray-300">{factionName}</span>
                      <span className="flex items-center gap-1">
                        {getRelationshipIcon(relationship)}
                        <span className="text-gray-400">{relationship}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {filteredFactions.length === 0 && (
        <div className="text-center py-12">
          <UserGroupIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">Aucune faction ne correspond à vos critères</p>
          <p className="text-gray-500 text-sm mt-2">Essayez de modifier vos filtres</p>
        </div>
      )}
    </div>
  )
}