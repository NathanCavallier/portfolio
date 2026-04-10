import { create } from 'zustand'
import { devtools, subscribeWithSelector } from 'zustand/middleware'
import type { PrisonFilters } from '@/types/api'

// Types pour le store
export interface AppState {
    // Mode d'interface
    viewMode: 'viewer' | 'admin'
    sidebarCollapsed: boolean

    // Filtres et recherche
    searchQuery: string
    searchQueries: {
        prisons: string
        factions: string
        characters: string
        artifacts: string
    }
    sortOptions: {
        prisons: string
        factions: string
        characters: string
        artifacts: string
    }
    activeFilters: {
        prisons: PrisonFilters
        factions: Record<string, unknown>
        characters: Record<string, unknown>
        artifacts: Record<string, unknown>
    }

    // Préférences utilisateur
    preferences: {
        theme: 'dark' | 'light'
        language: 'fr' | 'en'
        itemsPerPage: number
        defaultView: 'grid' | 'list'
    }

    // État temporaire des formulaires
    formData: {
        currentPrison?: Partial<any>
        currentFaction?: Partial<any>
        currentCharacter?: Partial<any>
        currentArtifact?: Partial<any>
    }

    // État de l'interface
    ui: {
        loading: {
            global: boolean
            prisons: boolean
            factions: boolean
        }
        notifications: Array<{
            id: string
            type: 'success' | 'error' | 'warning' | 'info'
            message: string
            timestamp: number
        }>
        modals: {
            confirmDelete: {
                isOpen: boolean
                entityType?: 'prison' | 'faction' | 'character' | 'artifact'
                entityId?: string
                entityName?: string
            }
            createEntity: {
                isOpen: boolean
                entityType?: 'prison' | 'faction' | 'character' | 'artifact'
            }
        }
    }

    // Navigation et historique
    navigation: {
        currentPath: string
        breadcrumbs: Array<{
            label: string
            path: string
        }>
        recentlyViewed: Array<{
            id: string
            type: 'prison' | 'faction' | 'character' | 'artifact'
            name: string
            timestamp: number
        }>
    }
}

// Actions du store
export interface AppActions {
    // Mode d'interface
    setViewMode: (mode: 'viewer' | 'admin') => void
    toggleSidebar: () => void

    // Recherche et filtres
    setSearchQuery: (query: string) => void
    setEntitySearchQuery: <T extends keyof AppState['searchQueries']>(
        entityType: T,
        query: string
    ) => void
    setSortOption: <T extends keyof AppState['sortOptions']>(
        entityType: T,
        sortBy: string
    ) => void
    setActiveFilters: <T extends keyof AppState['activeFilters']>(
        entityType: T,
        filters: AppState['activeFilters'][T]
    ) => void
    clearFilters: (entityType?: keyof AppState['activeFilters']) => void

    // Préférences
    setPreference: <T extends keyof AppState['preferences']>(
        key: T,
        value: AppState['preferences'][T]
    ) => void
    resetPreferences: () => void

    // Formulaires temporaires
    setFormData: <T extends keyof AppState['formData']>(
        entityType: T,
        data: AppState['formData'][T]
    ) => void
    clearFormData: (entityType?: keyof AppState['formData']) => void

    // Interface utilisateur
    setLoading: (section: keyof AppState['ui']['loading'], loading: boolean) => void
    addNotification: (notification: Omit<AppState['ui']['notifications'][0], 'id' | 'timestamp'>) => void
    removeNotification: (id: string) => void
    clearNotifications: () => void

    // Modales
    openModal: <T extends keyof AppState['ui']['modals']>(
        modalType: T,
        config: Partial<AppState['ui']['modals'][T]>
    ) => void
    closeModal: (modalType: keyof AppState['ui']['modals']) => void
    closeAllModals: () => void

    // Navigation
    setCurrentPath: (path: string) => void
    setBreadcrumbs: (breadcrumbs: AppState['navigation']['breadcrumbs']) => void
    addToRecentlyViewed: (item: Omit<AppState['navigation']['recentlyViewed'][0], 'timestamp'>) => void
    clearRecentlyViewed: () => void

    // Actions utilitaires
    reset: () => void
}

// État initial
const initialState: AppState = {
    viewMode: 'viewer',
    sidebarCollapsed: false,

    searchQuery: '',
    searchQueries: {
        prisons: '',
        factions: '',
        characters: '',
        artifacts: '',
    },
    sortOptions: {
        prisons: 'name_ASC',
        factions: 'name_ASC',
        characters: 'name_ASC',
        artifacts: 'name_ASC',
    },
    activeFilters: {
        prisons: {},
        factions: {},
        characters: {},
        artifacts: {},
    },

    preferences: {
        theme: 'dark',
        language: 'fr',
        itemsPerPage: 12,
        defaultView: 'grid',
    },

    formData: {},

    ui: {
        loading: {
            global: false,
            prisons: false,
            factions: false,
        },
        notifications: [],
        modals: {
            confirmDelete: {
                isOpen: false,
            },
            createEntity: {
                isOpen: false,
            },
        },
    },

    navigation: {
        currentPath: '/',
        breadcrumbs: [],
        recentlyViewed: [],
    },
}

// Store principal avec middleware
export const useAppStore = create<AppState & AppActions>()(
    devtools(
        subscribeWithSelector(
            (set, get) => ({
                ...initialState,

                // Mode d'interface
                setViewMode: (mode) => set({ viewMode: mode }),

                toggleSidebar: () => set((state) => ({
                    sidebarCollapsed: !state.sidebarCollapsed
                })),

                // Recherche et filtres
                setSearchQuery: (query) => set({ searchQuery: query }),

                setEntitySearchQuery: (entityType, query) => set((state) => ({
                    searchQueries: {
                        ...state.searchQueries,
                        [entityType]: query
                    }
                })),

                setSortOption: (entityType, sortBy) => set((state) => ({
                    sortOptions: {
                        ...state.sortOptions,
                        [entityType]: sortBy
                    }
                })),

                setActiveFilters: (entityType, filters) => set((state) => ({
                    activeFilters: {
                        ...state.activeFilters,
                        [entityType]: filters
                    }
                })),

                clearFilters: (entityType) => set((state) => ({
                    activeFilters: entityType ? {
                        ...state.activeFilters,
                        [entityType]: {}
                    } : {
                        prisons: {},
                        factions: {},
                        characters: {},
                        artifacts: {},
                    },
                    searchQuery: entityType ? state.searchQuery : ''
                })),

                // Préférences
                setPreference: (key, value) => set((state) => ({
                    preferences: {
                        ...state.preferences,
                        [key]: value
                    }
                })),

                resetPreferences: () => set({
                    preferences: { ...initialState.preferences }
                }),

                // Formulaires
                setFormData: (entityType, data) => set((state) => ({
                    formData: {
                        ...state.formData,
                        [entityType]: data
                    }
                })),

                clearFormData: (entityType) => set((state) => {
                    if (entityType) {
                        const { [entityType]: removed, ...remaining } = state.formData
                        return { formData: remaining }
                    }
                    return { formData: {} }
                }),

                // Interface utilisateur
                setLoading: (section, loading) => set((state) => ({
                    ui: {
                        ...state.ui,
                        loading: {
                            ...state.ui.loading,
                            [section]: loading
                        }
                    }
                })),

                addNotification: (notification) => set((state) => {
                    const newNotification = {
                        ...notification,
                        id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                        timestamp: Date.now(),
                    }

                    const newNotifications = [...state.ui.notifications, newNotification]

                    return {
                        ui: {
                            ...state.ui,
                            notifications: newNotifications.length > 5 ? newNotifications.slice(-5) : newNotifications
                        }
                    }
                }),

                removeNotification: (id) => set((state) => ({
                    ui: {
                        ...state.ui,
                        notifications: state.ui.notifications.filter((n) => n.id !== id)
                    }
                })),

                clearNotifications: () => set((state) => ({
                    ui: {
                        ...state.ui,
                        notifications: []
                    }
                })),

                // Modales
                openModal: (modalType, config) => set((state) => ({
                    ui: {
                        ...state.ui,
                        modals: {
                            ...state.ui.modals,
                            [modalType]: {
                                ...state.ui.modals[modalType],
                                ...config,
                                isOpen: true
                            }
                        }
                    }
                })),

                closeModal: (modalType) => set((state) => ({
                    ui: {
                        ...state.ui,
                        modals: {
                            ...state.ui.modals,
                            [modalType]: {
                                ...state.ui.modals[modalType],
                                isOpen: false
                            }
                        }
                    }
                })),

                closeAllModals: () => set((state) => {
                    const updatedModals = { ...state.ui.modals }
                    Object.keys(updatedModals).forEach(key => {
                        updatedModals[key as keyof typeof updatedModals].isOpen = false
                    })

                    return {
                        ui: {
                            ...state.ui,
                            modals: updatedModals
                        }
                    }
                }),

                // Navigation
                setCurrentPath: (path) => set((state) => ({
                    navigation: {
                        ...state.navigation,
                        currentPath: path
                    }
                })),

                setBreadcrumbs: (breadcrumbs) => set((state) => ({
                    navigation: {
                        ...state.navigation,
                        breadcrumbs
                    }
                })),

                addToRecentlyViewed: (item) => set((state) => {
                    const newItem = { ...item, timestamp: Date.now() }

                    // Supprime l'élément existant s'il existe
                    const filteredItems = state.navigation.recentlyViewed
                        .filter((existing) => !(existing.type === item.type && existing.id === item.id))

                    // Ajoute au début et limite à 10 éléments
                    const newRecentlyViewed = [newItem, ...filteredItems].slice(0, 10)

                    return {
                        navigation: {
                            ...state.navigation,
                            recentlyViewed: newRecentlyViewed
                        }
                    }
                }),

                clearRecentlyViewed: () => set((state) => ({
                    navigation: {
                        ...state.navigation,
                        recentlyViewed: []
                    }
                })),

                // Reset complet
                reset: () => set(() => ({ ...initialState })),
            })
        ),
        {
            name: 'ever-prisoners-app-store',
            partialize: (state: AppState & AppActions) => ({
                preferences: state.preferences,
                recentlyViewed: state.navigation.recentlyViewed,
                viewMode: state.viewMode,
                sidebarCollapsed: state.sidebarCollapsed,
            }),
        }
    )
)

// Selectors pour optimiser les re-renders
export const useViewMode = () => useAppStore((state) => state.viewMode)
export const useSearchQuery = () => useAppStore((state) => state.searchQuery)
export const useActiveFilters = () => useAppStore((state) => state.activeFilters)
export const usePreferences = () => useAppStore((state) => state.preferences)
export const useNotifications = () => useAppStore((state) => state.ui.notifications)
export const useModals = () => useAppStore((state) => state.ui.modals)
export const useRecentlyViewed = () => useAppStore((state) => state.navigation.recentlyViewed)

// Actions shortcuts
export const useAppActions = () => useAppStore((state) => ({
    setViewMode: state.setViewMode,
    setSearchQuery: state.setSearchQuery,
    setActiveFilters: state.setActiveFilters,
    clearFilters: state.clearFilters,
    addNotification: state.addNotification,
    openModal: state.openModal,
    closeModal: state.closeModal,
    addToRecentlyViewed: state.addToRecentlyViewed,
}))