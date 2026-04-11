'use client'

import UnifiedNav from '@/components/UnifiedNav'
import Link from 'next/link'

export default function ServicesPage() {
  return (
    <>
      <UnifiedNav currentApp="portfolio" />
      <div className="min-h-screen pt-24 bg-gradient-to-b from-background to-muted">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-12">Services & Missions Disponibles</h1>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1: Passerelle Jeunesse */}
            <a href="https://jeunesse.imogo.org/#services" className="group p-8 rounded-lg bg-card border-2 border-emerald-200 dark:border-emerald-800 hover:shadow-lg transition-all">
              <div className="mb-4">
                <div className="inline-block w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30"></div>
              </div>
              <h2 className="text-2xl font-bold mb-2 group-hover:text-emerald-600">Accompagnement Jeunesse</h2>
              <p className="text-muted-foreground mb-4">Garde d'enfants, accompagnement, missions variées avec gratifications libres</p>
              <p className="text-sm font-semibold text-emerald-600">Voir les services →</p>
            </a>

            {/* Card 2: ImuTask */}
            <a href="https://imutask.imogo.org" className="group p-8 rounded-lg bg-card border-2 border-purple-200 dark:border-purple-800 hover:shadow-lg transition-all">
              <div className="mb-4">
                <div className="inline-block w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-900/30"></div>
              </div>
              <h2 className="text-2xl font-bold mb-2 group-hover:text-purple-600">ImuTask - Marketplace</h2>
              <p className="text-muted-foreground mb-4">Proposer des missions, trouver des services, gérer vos tâches</p>
              <p className="text-sm font-semibold text-purple-600">Accéder à la plateforme →</p>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
