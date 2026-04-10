'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HomeIcon, BuildingLibraryIcon, UserGroupIcon, SparklesIcon, CogIcon, WrenchScrewdriverIcon } from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Accueil', href: '/', icon: HomeIcon },
  { name: 'Prisons', href: '/prisons', icon: BuildingLibraryIcon },
  { name: 'Factions', href: '/factions', icon: UserGroupIcon },
  { name: 'Artefacts', href: '/artifacts', icon: SparklesIcon },
  { name: 'Mécaniques', href: '/mechanics', icon: CogIcon, badge: 'Avancé' },
  { name: 'Admin', href: '/admin', icon: WrenchScrewdriverIcon, badge: 'Dev' },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Ever Prisoners
              </span>
            </Link>
          </div>
          
          <div className="flex space-x-8">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              const Icon = item.icon
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`
                    inline-flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors relative
                    ${isActive 
                      ? 'bg-blue-900/50 text-blue-400 border border-blue-500/30' 
                      : 'text-gray-300 hover:text-white hover:bg-gray-800'
                    }
                  `}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {item.name}
                  {item.badge && (
                    <span className="ml-2 px-2 py-1 bg-purple-600 text-purple-100 text-xs rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}