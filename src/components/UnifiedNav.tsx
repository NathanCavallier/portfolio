'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export type AppType = 'portfolio' | 'passerelle' | 'imutask'

interface UnifiedNavProps {
  currentApp?: AppType
}

const APPS = [
  {
    id: 'portfolio',
    name: 'Portfolio',
    href: 'https://portfolio.imogo.org',
  },
  {
    id: 'passerelle',
    name: 'Jeunesse',
    href: 'https://jeunesse.imogo.org',
  },
  {
    id: 'imutask',
    name: 'ImuTask',
    href: 'https://imutask.imogo.org',
  }
]

export default function UnifiedNav({
  currentApp = 'portfolio'
}: UnifiedNavProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const activeApp = APPS.find(app => app.id === currentApp)

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 w-full bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <a href="https://imogo.org" className="flex items-center gap-2 font-bold text-lg">
            <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg" />
            <span className="hidden sm:inline text-sm">IMOGO</span>
          </a>

          {/* Desktop Apps Navigation */}
          <div className="hidden md:flex items-center gap-0.5">
            {APPS.map((app) => (
              <a
                key={app.id}
                href={app.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeApp?.id === app.id
                    ? 'bg-accent/20 text-accent'
                    : 'text-foreground/70 hover:text-foreground hover:bg-muted/50'
                }`}
              >
                {app.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted/50 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {APPS.map((app) => (
              <a
                key={app.id}
                href={app.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeApp?.id === app.id
                    ? 'bg-accent/20 text-accent'
                    : 'text-foreground/70 hover:text-foreground hover:bg-muted/50'
                }`}
              >
                {app.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
