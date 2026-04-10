'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  SparklesIcon,
  ClockIcon,
  KeyIcon,
  ShieldCheckIcon,
  BoltIcon,
  EyeIcon,
  MagnifyingGlassIcon,
  StarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline'

// Types pour les artefacts
interface Artifact {
  id: string
  name: string
  prison: string
  pillar: string
  type: 'tool' | 'weapon' | 'key' | 'relic' | 'forbidden' | 'knowledge'
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic'
  status: 'active' | 'dormant' | 'lost' | 'sealed' | 'corrupted'
  power: number // 1-10
  description: string
  abilities: string[]
  history: string
  location?: string
  requirements?: string[]
  warnings?: string[]
  creator?: string
  discovered?: string
}

// Données des artefacts basées sur nos prisons
const artifactsData: Artifact[] = [
  // Prison du Temps - Artefacts temporels
  {
    id: 'horloge-paradoxe',
    name: 'Horloge du Paradoxe',
    prison: 'Prison du Temps',
    pillar: 'Chronos',
    type: 'tool',
    rarity: 'legendary',
    status: 'active',
    power: 9,
    description: 'Une horloge qui affiche simultanément tous les temps possibles, créant des boucles temporelles paradoxales.',
    abilities: [
      'Vision temporelle multiple',
      'Création de boucles causales',
      'Manipulation du flux temporel local'
    ],
    history: 'Créée par le premier Horloger Cosmique lors de la fondation de la Prison du Temps. Elle fut la première tentative de contrôler le temps absolument.',
    location: 'Chambre Centrale du Temps',
    requirements: ['Compréhension des paradoxes temporels', 'Résistance à la dissonance causale'],
    warnings: ['Peut créer des fractures temporelles permanentes', 'Risque d\'effacement temporel de l\'utilisateur'],
    creator: 'Premier Horloger Cosmique',
    discovered: 'Cycle Fondateur'
  },
  {
    id: 'cristal-instant-fige',
    name: 'Cristal de l\'Instant Figé',
    prison: 'Prison du Temps',
    pillar: 'Chronos',
    type: 'relic',
    rarity: 'rare',
    status: 'dormant',
    power: 6,
    description: 'Un cristal qui capture et préserve un instant parfait, utilisé par les Fixistes pour leurs rituels de stasis.',
    abilities: [
      'Stasis temporelle localisée',
      'Préservation d\'instants',
      'Résistance au changement temporel'
    ],
    history: 'Formé naturellement dans les zones de stasis prolongée, ces cristaux sont vénérés par les Fixistes.',
    location: 'Sanctuaire des Fixistes',
    requirements: ['Méditation de stasis', 'Acceptation de l\'immobilité'],
    creator: 'Formation naturelle temporelle',
    discovered: 'Instant Zéro'
  },
  {
    id: 'cle-boucle-infinie',
    name: 'Clé de la Boucle Infinie',
    prison: 'Prison du Temps',
    pillar: 'Chronos',
    type: 'key',
    rarity: 'mythic',
    status: 'lost',
    power: 10,
    description: 'La clé légendaire capable de briser définitivement les boucles temporelles de la Prison du Temps.',
    abilities: [
      'Libération temporelle absolue',
      'Destruction des boucles causales',
      'Accès aux corridors temporels'
    ],
    history: 'Forgée par les premiers Réconciliateurs, elle fut perdue lors de la Grande Réconciliation qui échoua.',
    requirements: ['Maîtrise de l\'harmonie temporelle', 'Sacrifice de sa propre temporalité'],
    warnings: ['Une seule utilisation possible', 'Détruit l\'utilisateur dans le processus'],
    creator: 'Conseil des Premiers Réconciliateurs',
    discovered: 'Synthèse Première'
  },

  // Prison Planétaire - Artefacts géologiques
  {
    id: 'marteau-tectonique',
    name: 'Marteau Tectonique',
    prison: 'Prison Planétaire',
    pillar: 'Topos',
    type: 'weapon',
    rarity: 'epic',
    status: 'active',
    power: 8,
    description: 'Un marteau capable de déclencher des séismes et de remodeler la géologie planétaire.',
    abilities: [
      'Déclenchement de séismes',
      'Manipulation tectonique',
      'Fracture des strates'
    ],
    history: 'Arme de guerre des Tectoniques, forgée dans les profondeurs du manteau planétaire.',
    location: 'Forges Souterraines',
    requirements: ['Force tectonique', 'Connexion aux plaques géologiques'],
    warnings: ['Peut déclencher des catastrophes planétaires'],
    creator: 'Sismographe Rebelle',
    discovered: 'Ère Sismique'
  },
  {
    id: 'carte-strates-eternelles',
    name: 'Carte des Strates Éternelles',
    prison: 'Prison Planétaire',
    pillar: 'Topos',
    type: 'knowledge',
    rarity: 'legendary',
    status: 'sealed',
    power: 7,
    description: 'Une carte géologique complète révélant tous les secrets et passages de la prison planétaire.',
    abilities: [
      'Navigation parfaite',
      'Révélation des passages secrets',
      'Compréhension géologique totale'
    ],
    history: 'Compilée par les Stratifiés sur des millénaires, elle contient la connaissance géologique absolue.',
    location: 'Archives Stratifiées (scellées)',
    requirements: ['Autorisation des Stratifiés', 'Compréhension géologique avancée'],
    creator: 'Archéologue du Pouvoir',
    discovered: 'Première Stratification'
  },

  // Prison Onirique - Artefacts du rêve
  {
    id: 'masque-lucidite',
    name: 'Masque de la Lucidité',
    prison: 'Prison Onirique',
    pillar: 'Maya',
    type: 'tool',
    rarity: 'rare',
    status: 'active',
    power: 7,
    description: 'Un masque qui permet de maintenir la conscience lucide dans les rêves les plus profonds.',
    abilities: [
      'Lucidité onirique permanente',
      'Résistance aux illusions',
      'Contrôle des rêves personnels'
    ],
    history: 'Créé par les premiers Lucides pour se protéger des manipulations oniriques.',
    location: 'Sanctuaire des Lucides',
    requirements: ['Entraînement à la lucidité', 'Résistance mentale élevée'],
    creator: 'Éveillé Perpétuel',
    discovered: 'Premier Éveil'
  },
  {
    id: 'encensoir-morphee',
    name: 'Encensoir de Morphée',
    prison: 'Prison Onirique',
    pillar: 'Maya',
    type: 'weapon',
    rarity: 'epic',
    status: 'active',
    power: 8,
    description: 'Un encensoir qui diffuse des vapeurs oniriques capables d\'emprisonner les consciences dans des rêves éternels.',
    abilities: [
      'Induction de sommeil éternel',
      'Création de cauchemars',
      'Manipulation onirique de masse'
    ],
    history: 'Artefact principal des Morphéens, alimenté par les rêves capturés des détenus.',
    location: 'Palais Morphéen',
    requirements: ['Allégeance aux Morphéens', 'Renoncement à sa propre lucidité'],
    warnings: ['Corruption onirique progressive de l\'utilisateur'],
    creator: 'Maître du Sommeil Éternel',
    discovered: 'Nuit Originelle'
  },
  {
    id: 'boussole-realite',
    name: 'Boussole de la Réalité',
    prison: 'Prison Onirique',
    pillar: 'Maya',
    type: 'key',
    rarity: 'mythic',
    status: 'lost',
    power: 9,
    description: 'Une boussole légendaire qui pointe toujours vers la vraie réalité, permettant l\'évasion définitive.',
    abilities: [
      'Détection de la réalité vraie',
      'Navigation entre dimensions',
      'Libération onirique absolue'
    ],
    history: 'Forgée par un Onironaute légendaire qui réussit à s\'échapper, elle fut perdue lors de son évasion.',
    requirements: ['Maîtrise onirique parfaite', 'Abandon de toutes les illusions'],
    warnings: ['Révèle des vérités insoutenables sur la nature de la réalité'],
    creator: 'Premier Onironaute Libéré',
    discovered: 'Évasion Légendaire'
  },

  // Bibliothèque Interdite - Artefacts du savoir
  {
    id: 'livre-silence-absolu',
    name: 'Livre du Silence Absolu',
    prison: 'Bibliothèque Interdite',
    pillar: 'Logos',
    type: 'forbidden',
    rarity: 'legendary',
    status: 'sealed',
    power: 9,
    description: 'Un livre qui contient tous les mots qui ne devraient jamais être prononcés, gardé dans le silence éternel.',
    abilities: [
      'Invocation du silence cosmique',
      'Effacement de concepts par les mots',
      'Révélation des vérités interdites'
    ],
    history: 'Écrit par le premier Gardien du Silence, il contient les mots qui peuvent détruire la réalité elle-même.',
    location: 'Voûte du Silence (ultra-sécurisée)',
    requirements: ['Vœu de silence éternel', 'Purification mentale absolue'],
    warnings: ['La lecture peut causer la folie ou l\'effacement existentiel', 'Chaque mot lu est définitivement perdu'],
    creator: 'Gardien du Silence Absolu',
    discovered: 'Silence Primordial'
  },
  {
    id: 'index-omniscient',
    name: 'Index Omniscient',
    prison: 'Bibliothèque Interdite',
    pillar: 'Logos',
    type: 'knowledge',
    rarity: 'mythic',
    status: 'active',
    power: 10,
    description: 'Un index qui référence instantanément toute connaissance existante dans la bibliothèque infinie.',
    abilities: [
      'Accès à toute connaissance',
      'Navigation bibliothécaire parfaite',
      'Synthèse informationnelle instantanée'
    ],
    history: 'Chef-d\'œuvre des Compilateurs, il représente l\'aboutissement de leur quête de catalogage universel.',
    location: 'Centre de la Bibliothèque Infinie',
    requirements: ['Autorisation de l\'Archiviste Suprême', 'Capacité de traitement informationnel illimitée'],
    warnings: ['Peut causer une surcharge cognitive fatale'],
    creator: 'Archiviste Suprême',
    discovered: 'Premier Catalogage'
  },

  // Arène des Émotions - Artefacts émotionnels
  {
    id: 'coeur-equilibre',
    name: 'Cœur de l\'Équilibre',
    prison: 'Arène des Émotions',
    pillar: 'Soma',
    type: 'relic',
    rarity: 'legendary',
    status: 'dormant',
    power: 8,
    description: 'Un cœur cristallisé qui harmonise toutes les émotions en une sérénité parfaite.',
    abilities: [
      'Équilibrage émotionnel',
      'Résistance aux passions extrêmes',
      'Induction de sérénité'
    ],
    history: 'Formé par la cristallisation des émotions d\'un détenu qui atteignit l\'équilibre parfait.',
    location: 'Sanctuaire de la Sérénité',
    requirements: ['Maîtrise émotionnelle avancée', 'Acceptation de toutes les émotions'],
    creator: 'Formation naturelle émotionnelle',
    discovered: 'Moment de Sérénité Parfaite'
  },

  // Tribunal Éternel - Artefacts de justice
  {
    id: 'balance-verite-absolue',
    name: 'Balance de la Vérité Absolue',
    prison: 'Tribunal Éternel',
    pillar: 'Polis',
    type: 'relic',
    rarity: 'mythic',
    status: 'active',
    power: 10,
    description: 'Une balance cosmique qui pèse la vérité absolue et la justice parfaite.',
    abilities: [
      'Révélation de la vérité absolue',
      'Jugement parfait et impartial',
      'Dissolution des mensonges'
    ],
    history: 'Artefact fondateur du Tribunal Éternel, elle incarne la justice cosmique elle-même.',
    location: 'Cour Suprême du Tribunal',
    requirements: ['Pureté morale absolue', 'Acceptation de la vérité sans condition'],
    warnings: ['Révèle des vérités qui peuvent briser les âmes'],
    creator: 'Justice Cosmique Incarnée',
    discovered: 'Fondation du Tribunal'
  }
]

const artifactTypes = ['Tous', 'tool', 'weapon', 'key', 'relic', 'forbidden', 'knowledge']
const rarities = ['Toutes', 'common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic']
const statuses = ['Tous', 'active', 'dormant', 'lost', 'sealed', 'corrupted']
const prisons = ['Toutes', 'Prison du Temps', 'Prison Planétaire', 'Prison Onirique', 'Bibliothèque Interdite', 'Arène des Émotions', 'Tribunal Éternel']

export default function ArtifactsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('Tous')
  const [selectedRarity, setSelectedRarity] = useState('Toutes')
  const [selectedStatus, setSelectedStatus] = useState('Tous')
  const [selectedPrison, setSelectedPrison] = useState('Toutes')

  // Filtrage des artefacts
  const filteredArtifacts = artifactsData.filter(artifact => {
    const matchesSearch = artifact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         artifact.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         artifact.abilities.some(ability => ability.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesType = selectedType === 'Tous' || artifact.type === selectedType
    const matchesRarity = selectedRarity === 'Toutes' || artifact.rarity === selectedRarity
    const matchesStatus = selectedStatus === 'Tous' || artifact.status === selectedStatus
    const matchesPrison = selectedPrison === 'Toutes' || artifact.prison === selectedPrison

    return matchesSearch && matchesType && matchesRarity && matchesStatus && matchesPrison
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'tool': return <SparklesIcon className="w-5 h-5" />
      case 'weapon': return <BoltIcon className="w-5 h-5" />
      case 'key': return <KeyIcon className="w-5 h-5" />
      case 'relic': return <StarIcon className="w-5 h-5" />
      case 'forbidden': return <ExclamationTriangleIcon className="w-5 h-5" />
      case 'knowledge': return <EyeIcon className="w-5 h-5" />
      default: return <SparklesIcon className="w-5 h-5" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'tool': return 'text-blue-400 bg-blue-400/10 border-blue-400/20'
      case 'weapon': return 'text-red-400 bg-red-400/10 border-red-400/20'
      case 'key': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'
      case 'relic': return 'text-purple-400 bg-purple-400/10 border-purple-400/20'
      case 'forbidden': return 'text-gray-900 bg-red-500/20 border-red-500/40'
      case 'knowledge': return 'text-green-400 bg-green-400/10 border-green-400/20'
      default: return 'text-gray-400'
    }
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-400 bg-gray-400/10 border-gray-400/20'
      case 'uncommon': return 'text-green-400 bg-green-400/10 border-green-400/20'
      case 'rare': return 'text-blue-400 bg-blue-400/10 border-blue-400/20'
      case 'epic': return 'text-purple-400 bg-purple-400/10 border-purple-400/20'
      case 'legendary': return 'text-orange-400 bg-orange-400/10 border-orange-400/20'
      case 'mythic': return 'text-pink-400 bg-pink-400/10 border-pink-400/20'
      default: return 'text-gray-400'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-400/10 border-green-400/20'
      case 'dormant': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'
      case 'lost': return 'text-gray-400 bg-gray-400/10 border-gray-400/20'
      case 'sealed': return 'text-red-400 bg-red-400/10 border-red-400/20'
      case 'corrupted': return 'text-purple-900 bg-purple-400/10 border-purple-400/20'
      default: return 'text-gray-400'
    }
  }

  const getPowerStars = (power: number) => {
    return Array.from({ length: 10 }, (_, i) => (
      <StarIcon
        key={i}
        className={`w-3 h-3 ${i < power ? 'text-yellow-400 fill-current' : 'text-gray-600'}`}
      />
    ))
  }

  const getTypeLabel = (type: string) => {
    const labels = {
      'tool': 'Outil',
      'weapon': 'Arme',
      'key': 'Clé',
      'relic': 'Relique',
      'forbidden': 'Interdit',
      'knowledge': 'Savoir'
    }
    return labels[type as keyof typeof labels] || type
  }

  const getRarityLabel = (rarity: string) => {
    const labels = {
      'common': 'Commun',
      'uncommon': 'Peu commun',
      'rare': 'Rare',
      'epic': 'Épique',
      'legendary': 'Légendaire',
      'mythic': 'Mythique'
    }
    return labels[rarity as keyof typeof labels] || rarity
  }

  const getStatusLabel = (status: string) => {
    const labels = {
      'active': 'Actif',
      'dormant': 'Dormant',
      'lost': 'Perdu',
      'sealed': 'Scellé',
      'corrupted': 'Corrompu'
    }
    return labels[status as keyof typeof labels] || status
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          Codex des Artefacts
        </h1>
        <p className="text-gray-400 text-lg">
          Catalogue des {artifactsData.length} objets de pouvoir à travers les Prisons-Royaumes
        </p>
      </div>

      {/* Filtres et Recherche */}
      <div className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800/50">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {/* Recherche */}
          <div className="lg:col-span-2">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher par nom, description ou capacité..."
                className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Filtres */}
          <div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
              aria-label="Filtrer par type d'artefact"
            >
              {artifactTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'Tous' ? 'Tous' : getTypeLabel(type)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={selectedRarity}
              onChange={(e) => setSelectedRarity(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
              aria-label="Filtrer par rareté"
            >
              {rarities.map(rarity => (
                <option key={rarity} value={rarity}>
                  {rarity === 'Toutes' ? 'Toutes' : getRarityLabel(rarity)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-2 focus:ring-blue-500"
              aria-label="Filtrer par statut"
            >
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status === 'Tous' ? 'Tous' : getStatusLabel(status)}
                </option>
              ))}
            </select>
          </div>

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
          {filteredArtifacts.length} artefact(s) trouvé(s)
        </div>
      </div>

      {/* Liste des Artefacts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {filteredArtifacts.map((artifact, index) => (
          <motion.div
            key={artifact.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-gray-900/30 rounded-xl p-6 border border-gray-800/50 hover:border-gray-700/70 transition-all duration-300"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  {getTypeIcon(artifact.type)}
                  {artifact.name}
                </h3>
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                  <span>{artifact.prison}</span>
                  <span>•</span>
                  <span>Pilier: {artifact.pillar}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <span className={`px-2 py-1 text-xs rounded-full border ${getTypeColor(artifact.type)}`}>
                  {getTypeLabel(artifact.type)}
                </span>
                <span className={`px-2 py-1 text-xs rounded-full border ${getRarityColor(artifact.rarity)}`}>
                  {getRarityLabel(artifact.rarity)}
                </span>
                <span className={`px-2 py-1 text-xs rounded-full border ${getStatusColor(artifact.status)}`}>
                  {getStatusLabel(artifact.status)}
                </span>
              </div>
            </div>

            {/* Puissance */}
            <div className="mb-4 p-3 bg-gray-800/30 rounded-lg border border-gray-700/30">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-yellow-400">Puissance</span>
                <span className="text-xs text-gray-400">{artifact.power}/10</span>
              </div>
              <div className="flex gap-1">
                {getPowerStars(artifact.power)}
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
              {artifact.description}
            </p>

            {/* Capacités */}
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-blue-400 mb-2">Capacités</h4>
              <ul className="space-y-1">
                {artifact.abilities.slice(0, 3).map((ability, idx) => (
                  <li key={idx} className="text-xs text-gray-400 flex items-start gap-2">
                    <CheckCircleIcon className="w-3 h-3 text-blue-400 mt-0.5 flex-shrink-0" />
                    <span>{ability}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Histoire */}
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-green-400 mb-2">Histoire</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                {artifact.history}
              </p>
              {artifact.creator && (
                <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                  <span>Créateur: {artifact.creator}</span>
                  {artifact.discovered && (
                    <>
                      <span>•</span>
                      <span>Découvert: {artifact.discovered}</span>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Localisation */}
            {artifact.location && (
              <div className="mb-4 p-2 bg-blue-400/10 rounded border border-blue-400/20">
                <div className="flex items-center gap-2 text-xs text-blue-300">
                  <ClockIcon className="w-3 h-3" />
                  <span>Localisation: {artifact.location}</span>
                </div>
              </div>
            )}

            {/* Exigences */}
            {artifact.requirements && artifact.requirements.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-semibold text-orange-400 mb-2">Exigences</h4>
                <div className="flex flex-wrap gap-1">
                  {artifact.requirements.slice(0, 2).map(req => (
                    <span
                      key={req}
                      className="px-2 py-1 text-xs bg-orange-400/10 text-orange-300 rounded-full border border-orange-400/20"
                    >
                      {req}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Avertissements */}
            {artifact.warnings && artifact.warnings.length > 0 && (
              <div className="p-3 bg-red-900/20 rounded-lg border border-red-500/30">
                <div className="flex items-center gap-2 mb-2">
                  <ExclamationTriangleIcon className="w-4 h-4 text-red-400" />
                  <span className="text-sm font-semibold text-red-400">Avertissements</span>
                </div>
                <ul className="space-y-1">
                  {artifact.warnings.slice(0, 2).map((warning, idx) => (
                    <li key={idx} className="text-xs text-red-300 flex items-start gap-2">
                      <span className="text-red-400 mt-0.5">⚠</span>
                      <span>{warning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {filteredArtifacts.length === 0 && (
        <div className="text-center py-12">
          <SparklesIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg">Aucun artefact ne correspond à vos critères</p>
          <p className="text-gray-500 text-sm mt-2">Essayez de modifier vos filtres</p>
        </div>
      )}
    </div>
  )
}