'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  BuildingLibraryIcon,
  UserGroupIcon,
  SparklesIcon,
  CogIcon,
  ArrowRightIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline'
import { GlobalStatsDisplay } from '@/components/home/GlobalStatsDisplay'
import { FeaturedPrisons } from '@/components/home/FeaturedPrisons'
import { AdvancedSearchBar } from '@/components/home/AdvancedSearchBar'
import TestDataSystem from '@/components/test/TestDataSystem'
import type { PrisonFilters } from '@/types/api'

export default function HomePage() {
  const [searchActive, setSearchActive] = useState(false)
  const [currentFilters, setCurrentFilters] = useState<PrisonFilters>({})
  
  const handleSearch = (query: string, filters: PrisonFilters) => {
    setCurrentFilters({ ...filters, search: query })
    setSearchActive(true)
    // Navigation vers les résultats se fera plus tard
  }

  // Sections principales de navigation
  const mainSections = [
    {
      title: 'Registre des Prisons',
      description: 'Explorez les 48 Prisons-Royaumes organisées par les 7 Piliers de la Captivité',
      href: '/prisons',
      icon: BuildingLibraryIcon,
      color: 'from-purple-600 to-blue-600',
      features: ['Prison du Temps', 'Prison Planétaire', 'Prison Onirique', '+45 autres domaines']
    },
    {
      title: 'Atlas des Factions',
      description: 'Découvrez les alliances, rivalités et philosophies qui animent les Prisons-Royaumes',
      href: '/factions',
      icon: UserGroupIcon,
      color: 'from-green-600 to-cyan-600',
      features: ['Chronophages', 'Fixistes', 'Réconciliateurs', '+9 autres factions']
    },
    {
      title: 'Codex des Artefacts',
      description: 'Cataloguez les objets de pouvoir légendaires dispersés à travers les domaines',
      href: '/artifacts',
      icon: SparklesIcon,
      color: 'from-yellow-600 to-orange-600',
      features: ['Horloge du Paradoxe', 'Clé de la Boucle Infinie', 'Masque de la Lucidité', '+12 autres']
    },
    {
      title: 'Mécaniques Avancées',
      description: 'Maîtrisez les systèmes complexes qui régissent l\'univers des Éternels Prisonniers',
      href: '/mechanics',
      icon: CogIcon,
      color: 'from-red-600 to-pink-600',
      features: ['Économie des Ressources', 'Réseau Nexus', 'Pile de Lois', 'Système d\'Évolution']
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Hero Section avec recherche */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h1 
              className="text-5xl md:text-6xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Codex Vault
            </motion.h1>
            <motion.p 
              className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Le système de gestion centralisé pour l'univers transmédia des Éternels Prisonniers. 
              Explorez, créez et organisez les 48 Prisons-Royaumes avec leurs mécaniques complexes.
            </motion.p>
          </div>

          {/* Statistiques globales dynamiques */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <GlobalStatsDisplay />
          </motion.div>

          {/* Barre de recherche avancée */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <AdvancedSearchBar onSearch={handleSearch} />
          </motion.div>
        </div>
      </section>

      {/* Prisons en vedette */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <FeaturedPrisons />
          </motion.div>
        </div>
      </section>

      {/* Sections principales */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mainSections.map((section, index) => (
              <motion.div
                key={section.title}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.0 + index * 0.1 }}
              >
                <Link href={section.href} className="block">
                  <div className="relative overflow-hidden bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:bg-gray-800/70 transition-all duration-300 group-hover:scale-[1.02]">
                    <div className={`absolute inset-0 bg-gradient-to-br ${section.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                    
                    <div className="relative">
                      <section.icon className="w-12 h-12 text-white mb-4" />
                      
                      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">
                        {section.title}
                      </h3>
                      
                      <p className="text-gray-300 mb-6">
                        {section.description}
                      </p>
                      
                      <div className="space-y-2 mb-6">
                        {section.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center text-sm text-gray-400">
                            <div className="w-2 h-2 bg-blue-400 rounded-full mr-3" />
                            {feature}
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex items-center text-blue-400 group-hover:text-blue-300 transition-colors">
                        <span className="mr-2">Explorer maintenant</span>
                        <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Call-to-Action */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-12"
          >
            <BookOpenIcon className="w-16 h-16 text-blue-400 mx-auto mb-6" />
            
            <h2 className="text-3xl font-bold text-white mb-4">
              Commencez votre exploration
            </h2>
            
            <p className="text-gray-300 mb-8 text-lg">
              Plongez dans l'univers des Éternels Prisonniers et découvrez les secrets 
              des 48 Prisons-Royaumes. Chaque domaine recèle ses propres mystères et défis.
            </p>
            
            <Link 
              href="/prisons"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors group"
            >
              Découvrir les Prisons-Royaumes
              <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Phase 1.2 Test Section */}
      <section className="py-8">
        <TestDataSystem />
      </section>
    </div>
  )
}
