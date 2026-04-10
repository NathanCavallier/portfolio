'use client'

import { useState } from 'react'
import { 
  XMarkIcon,
  FunnelIcon,
  TagIcon,
  BuildingLibraryIcon,
  ClockIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'
import type { PrisonFilters } from '@/types/api'

interface PrisonFiltersProps {
  filters: Partial<PrisonFilters>
  onChange: (filters: Partial<PrisonFilters>) => void
  onClear: () => void
}

// Données de référence pour les filtres
const PILLAR_OPTIONS = [
  { value: 'Chronos', label: 'Chronos - Le Temps', color: 'text-blue-400' },
  { value: 'Topos', label: 'Topos - L\'Espace', color: 'text-green-400' },
  { value: 'Psyche', label: 'Psyché - L\'Âme', color: 'text-purple-400' },
  { value: 'Logos', label: 'Logos - L\'Ordre', color: 'text-yellow-400' },
  { value: 'Pathos', label: 'Pathos - L\'Émotion', color: 'text-red-400' },
  { value: 'Ethos', label: 'Éthos - L\'Éthique', color: 'text-indigo-400' },
  { value: 'Nomos', label: 'Nomos - La Loi', color: 'text-orange-400' },
  { value: 'Kosmos', label: 'Kosmos - L\'Univers', color: 'text-pink-400' }
]

const PRIORITY_OPTIONS = [
  { value: 'Alpha', label: 'Alpha - Priorité Maximum', color: 'text-red-500' },
  { value: 'Beta', label: 'Beta - Priorité Haute', color: 'text-orange-500' },
  { value: 'Gamma', label: 'Gamma - Priorité Moyenne', color: 'text-yellow-500' },
  { value: 'Delta', label: 'Delta - Priorité Basse', color: 'text-green-500' },
  { value: 'Omega', label: 'Omega - Concept', color: 'text-gray-500' }
]

const STATUS_OPTIONS = [
  { value: 'active', label: '🟢 Actif - Entièrement opérationnel' },
  { value: 'development', label: '🟡 En Développement' },
  { value: 'concept', label: '🔵 Concept - Phase d\'idéation' },
  { value: 'maintenance', label: '🟠 Maintenance' },
  { value: 'archived', label: '⚫ Archivé' }
]

const SECURITY_LEVELS = [
  { value: 1, label: 'Niveau 1 - Sécurité Minimale' },
  { value: 2, label: 'Niveau 2 - Sécurité Standard' },
  { value: 3, label: 'Niveau 3 - Sécurité Élevée' },
  { value: 4, label: 'Niveau 4 - Sécurité Maximum' },
  { value: 5, label: 'Niveau 5 - Sécurité Cosmique' }
]

export function PrisonFilters({ filters, onChange, onClear }: PrisonFiltersProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['pillar', 'priority']))

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections)
    if (newExpanded.has(section)) {
      newExpanded.delete(section)
    } else {
      newExpanded.add(section)
    }
    setExpandedSections(newExpanded)
  }

  const handleMultiSelect = (key: keyof PrisonFilters, value: string) => {
    const currentValues = Array.isArray(filters[key]) 
      ? (filters[key] as string[])
      : (filters[key] ? [filters[key] as string] : [])
    
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value]
    
    onChange({ [key]: newValues.length > 0 ? newValues : undefined })
  }

  const handleRangeChange = (key: keyof PrisonFilters, field: 'min' | 'max', value: number | undefined) => {
    const currentRange = (filters[key] as { min?: number; max?: number }) || {}
    const newRange = { ...currentRange, [field]: value }
    
    // Supprime la range si elle est vide
    if (!newRange.min && !newRange.max) {
      onChange({ [key]: undefined })
    } else {
      onChange({ [key]: newRange })
    }
  }

  const getActiveFiltersCount = () => {
    return Object.values(filters).filter(value => 
      value !== undefined && 
      value !== null && 
      (Array.isArray(value) ? value.length > 0 : true)
    ).length
  }

  const FilterSection = ({ 
    title, 
    icon: Icon, 
    sectionKey, 
    children 
  }: { 
    title: string
    icon: any
    sectionKey: string
    children: React.ReactNode 
  }) => {
    const isExpanded = expandedSections.has(sectionKey)
    
    return (
      <div className="border border-gray-700 rounded-lg overflow-hidden">
        <button
          onClick={() => toggleSection(sectionKey)}
          className="w-full px-4 py-3 bg-gray-800/50 hover:bg-gray-800/70 flex items-center justify-between transition-colors"
        >
          <div className="flex items-center gap-2">
            <Icon className="w-4 h-4 text-purple-400" />
            <span className="font-medium text-white">{title}</span>
          </div>
          <div className="flex items-center gap-2">
            {/* Indicateur de filtres actifs */}
            <div className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </button>
        
        {isExpanded && (
          <div className="p-4 bg-gray-900/30">
            {children}
          </div>
        )}
      </div>
    )
  }

  const CheckboxOption = ({ 
    value, 
    label, 
    checked, 
    onChange: onOptionChange,
    color 
  }: {
    value: string
    label: string
    checked: boolean
    onChange: (value: string) => void
    color?: string
  }) => (
    <label className="flex items-center gap-3 py-2 cursor-pointer hover:bg-gray-800/30 rounded px-2 transition-colors">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => onOptionChange(value)}
        className="w-4 h-4 text-purple-600 bg-gray-800 border-gray-600 rounded focus:ring-purple-500 focus:ring-2"
      />
      <span className={`text-sm ${color || 'text-gray-300'}`}>
        {label}
      </span>
    </label>
  )

  return (
    <div className="space-y-4">
      {/* Header avec compteur et bouton reset */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FunnelIcon className="w-5 h-5 text-purple-400" />
          <h3 className="text-lg font-semibold text-white">Filtres Avancés</h3>
          {getActiveFiltersCount() > 0 && (
            <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
              {getActiveFiltersCount()}
            </span>
          )}
        </div>
        
        {getActiveFiltersCount() > 0 && (
          <button
            onClick={onClear}
            className="flex items-center gap-1 text-gray-400 hover:text-white transition-colors text-sm"
          >
            <XMarkIcon className="w-4 h-4" />
            Tout effacer
          </button>
        )}
      </div>

      {/* Grille de filtres */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Filtre par Pilier */}
        <FilterSection title="Pilier Cosmique" icon={SparklesIcon} sectionKey="pillar">
          <div className="space-y-1">
            {PILLAR_OPTIONS.map(option => (
              <CheckboxOption
                key={option.value}
                value={option.value}
                label={option.label}
                checked={Array.isArray(filters.pillar) 
                  ? (filters.pillar as string[]).includes(option.value)
                  : filters.pillar === option.value
                }
                onChange={(value) => handleMultiSelect('pillar', value)}
                color={option.color}
              />
            ))}
          </div>
        </FilterSection>

        {/* Filtre par Priorité */}
        <FilterSection title="Niveau de Priorité" icon={TagIcon} sectionKey="priority">
          <div className="space-y-1">
            {PRIORITY_OPTIONS.map(option => (
              <CheckboxOption
                key={option.value}
                value={option.value}
                label={option.label}
                checked={Array.isArray(filters.priority) 
                  ? (filters.priority as string[]).includes(option.value)
                  : filters.priority === option.value
                }
                onChange={(value) => handleMultiSelect('priority', value)}
                color={option.color}
              />
            ))}
          </div>
        </FilterSection>

        {/* Filtre par Statut */}
        <FilterSection title="Statut Opérationnel" icon={ClockIcon} sectionKey="status">
          <div className="space-y-1">
            {STATUS_OPTIONS.map(option => (
              <CheckboxOption
                key={option.value}
                value={option.value}
                label={option.label}
                checked={Array.isArray(filters.status) 
                  ? (filters.status as string[]).includes(option.value)
                  : filters.status === option.value
                }
                onChange={(value) => handleMultiSelect('status', value)}
              />
            ))}
          </div>
        </FilterSection>

        {/* Filtres numériques */}
        <FilterSection title="Métriques" icon={BuildingLibraryIcon} sectionKey="metrics">
          <div className="space-y-4">
            {/* Population */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Population (détenus)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={(filters.population as any)?.min || ''}
                  onChange={(e) => handleRangeChange('population', 'min', 
                    e.target.value ? parseInt(e.target.value) : undefined
                  )}
                  className="px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white text-sm focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={(filters.population as any)?.max || ''}
                  onChange={(e) => handleRangeChange('population', 'max', 
                    e.target.value ? parseInt(e.target.value) : undefined
                  )}
                  className="px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white text-sm focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
                />
              </div>
            </div>

            {/* Niveau de sécurité */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Niveau de Sécurité
              </label>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={(filters.securityLevel as any)?.min || ''}
                  onChange={(e) => handleRangeChange('securityLevel', 'min', 
                    e.target.value ? parseInt(e.target.value) : undefined
                  )}
                  className="px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white text-sm focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
                  aria-label="Niveau de sécurité minimum"
                >
                  <option value="">Min</option>
                  {SECURITY_LEVELS.map(level => (
                    <option key={level.value} value={level.value}>
                      {level.value}
                    </option>
                  ))}
                </select>
                <select
                  value={(filters.securityLevel as any)?.max || ''}
                  onChange={(e) => handleRangeChange('securityLevel', 'max', 
                    e.target.value ? parseInt(e.target.value) : undefined
                  )}
                  className="px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white text-sm focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
                  aria-label="Niveau de sécurité maximum"
                >
                  <option value="">Max</option>
                  {SECURITY_LEVELS.map(level => (
                    <option key={level.value} value={level.value}>
                      {level.value}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </FilterSection>
      </div>

      {/* Résumé des filtres actifs */}
      {getActiveFiltersCount() > 0 && (
        <div className="bg-purple-600/10 border border-purple-500/20 rounded-lg p-4">
          <h4 className="text-sm font-medium text-purple-300 mb-2">Filtres Actifs:</h4>
          <div className="flex flex-wrap gap-2">
            {Object.entries(filters).map(([key, value]) => {
              if (!value) return null
              
              const formatValue = (val: any) => {
                if (Array.isArray(val)) {
                  return val.length === 1 ? val[0] : `${val.length} sélectionnés`
                }
                if (typeof val === 'object' && val.min !== undefined || val.max !== undefined) {
                  return `${val.min || '∞'} - ${val.max || '∞'}`
                }
                return String(val)
              }

              return (
                <span
                  key={key}
                  className="inline-flex items-center gap-1 bg-purple-600/20 text-purple-300 text-xs px-2 py-1 rounded-full"
                >
                  {key}: {formatValue(value)}
                  <button
                    onClick={() => onChange({ [key]: undefined })}
                    className="hover:text-white transition-colors"
                    aria-label={`Supprimer le filtre ${key}`}
                    title={`Supprimer le filtre ${key}`}
                  >
                    <XMarkIcon className="w-3 h-3" />
                  </button>
                </span>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}