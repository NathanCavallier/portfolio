// src/app/dashboard/page.tsx (Version mise à jour)
"use client"

import React, { useEffect } from 'react'
import useAuth from '../../hooks/useAuth'
import { useRouter } from 'next/navigation'
import DashboardSidebar from '../../components/widgets/DashboardSidebar'
import AliceChatBar from '../../components/widgets/AliceChatBar'
import MailSummaryWidget from '../../components/widgets/MailSummaryWidget'
import TasksDashboardWidget from '../../components/widgets/TasksDashboardWidget'
import AgendaWidget from '../../components/widgets/AgendaWidget'
import QuickNoteWidget from '../../components/widgets/QuickNoteWidget'
import ProjectsOverviewWidget from '../../components/widgets/ProjectsOverviewWidget'
import WeatherWidget from '../../components/widgets/WeatherWidget'
import ClassicalInspirationWidget from '../../components/widgets/ClassicalInspirationWidget'
import styles from '../../styles/Dashboard.module.css'

interface DashboardLayoutClientProps {
  children: React.ReactNode
}

export default function DashboardLayoutClient({ children }: DashboardLayoutClientProps) {
  const { isLoggedIn, isLoading, user } = useAuth() || {}
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.replace('/login')
    }
  }, [isLoading, isLoggedIn, router])

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        Chargement...
      </div>
    )
  }

  if (!isLoggedIn) {
    return (
      <div className="flex justify-center items-center h-screen">
        Redirection...
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          <div className={styles.dashboardContainer}>
            {user && (
              <h1 className="text-3xl font-semibold text-gray-800 mb-2">
                Bonjour, {user.username} !
              </h1>
            )}
            <p className="text-gray-600 mb-8">
              Voici un aperçu de votre univers Alice.
            </p>

            <div className={styles.widgetsGrid}>
              {children}
              {/* Widgets principaux */}
              <MailSummaryWidget />
              <TasksDashboardWidget />
              <AgendaWidget />

              {/* Autres widgets */}
              <QuickNoteWidget />
              <ProjectsOverviewWidget />
              <WeatherWidget />
              <ClassicalInspirationWidget />
            </div>
          </div>
        </main>
        <AliceChatBar />
      </div>
    </div>
  )
}