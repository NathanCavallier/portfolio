// Composant pour visualiser le Registre des 48 Prisons
// Organisé par Piliers et Priorités de développement

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BuildingLibraryIcon,
  ClockIcon,
  GlobeEuropeAfricaIcon,
  EyeIcon,
  HeartIcon,
  ChatBubbleLeftRightIcon,
  CubeIcon,
  StarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ArrowTrendingUpIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

// Types TypeScript
interface Prison {
  id: number;
  name: string;
  pillarType: PillarType;
  priorityLevel: PriorityLevel;
  description: string;
  escapeCondition: string;
  developmentStatus: DevelopmentStatus;
  visionaryCount?: number;
  stabilityIndex?: number;
  uniqueFeatures?: string[];
}

type PillarType = 'CHRONOS' | 'POLIS' | 'LOGOS' | 'SOMA' | 'ANANKE' | 'MAYA' | 'TOPOS';
type PriorityLevel = 'ALPHA' | 'BETA' | 'GAMMA' | 'DELTA' | 'OMEGA';

interface DevelopmentStatus {
  conceptual: number;
  technical: number;
  narrative: number;
  gameplay: number;
  overall: number;
}

interface PillarInfo {
  type: PillarType;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  guardian: string;
}

const PrisonRegistryViewer: React.FC = () => {
  const [selectedPillar, setSelectedPillar] = useState<PillarType | null>(null);
  const [selectedPriority, setSelectedPriority] = useState<PriorityLevel | null>(null);
  const [viewMode, setViewMode] = useState<'pillars' | 'priorities' | 'overview'>('overview');
  const [showDetails, setShowDetails] = useState(false);

  // Configuration des Piliers
  const pillars: PillarInfo[] = [
    {
      type: 'CHRONOS',
      name: 'Prison du Temps',
      description: 'Le temps fragmenté, weaponisé, devenu cage absolue',
      icon: ClockIcon,
      color: 'text-purple-400 bg-purple-900/20',
      guardian: 'L\'Horloger Cosmique'
    },
    {
      type: 'POLIS', 
      name: 'Prison Sociale',
      description: 'La hiérarchie et les codes sociaux comme chaînes invisibles',
      icon: BuildingLibraryIcon,
      color: 'text-red-400 bg-red-900/20',
      guardian: 'Le Sénat Éternel'
    },
    {
      type: 'LOGOS',
      name: 'Prison du Langage & Pensée', 
      description: 'Les mots, la logique et les nombres formant des murs',
      icon: ChatBubbleLeftRightIcon,
      color: 'text-blue-400 bg-blue-900/20',
      guardian: 'Les Archivistes du Verbe'
    },
    {
      type: 'SOMA',
      name: 'Prison Biologique',
      description: 'Le corps et la biologie comme cages vivantes',
      icon: HeartIcon,
      color: 'text-green-400 bg-green-900/20', 
      guardian: 'La Biomasse Consciente'
    },
    {
      type: 'ANANKE',
      name: 'Prison du Destin',
      description: 'Les prophéties et le jugement final comme inéluctables',
      icon: StarIcon,
      color: 'text-yellow-400 bg-yellow-900/20',
      guardian: 'Les Tisseuses de Destin'
    },
    {
      type: 'MAYA',
      name: 'Prison de la Perception', 
      description: 'La réalité comme illusion, la perception forge les barreaux',
      icon: EyeIcon,
      color: 'text-pink-400 bg-pink-900/20',
      guardian: 'L\'Oeil de Maya'
    },
    {
      type: 'TOPOS',
      name: 'Prison de l\'Espace',
      description: 'L\'espace physique lui-même comme cage absolue',
      icon: CubeIcon,
      color: 'text-cyan-400 bg-cyan-900/20',
      guardian: 'L\'Architecte Infini'
    }
  ];

  // Données simulées des prisons (version étendue)
  const prisons: Prison[] = [
    // PILIER CHRONOS - Priorité Alpha
    {
      id: 4,
      name: 'Prison du Temps',
      pillarType: 'CHRONOS',
      priorityLevel: 'ALPHA',
      description: 'Fragment temporel où passé, présent et futur coexistent dans un chaos ordonné',
      escapeCondition: 'Créer un Moment Zéro qui n\'a jamais existé et transcender la temporalité',
      developmentStatus: { conceptual: 100, technical: 95, narrative: 90, gameplay: 85, overall: 92.5 },
      visionaryCount: 89,
      stabilityIndex: 0.23,
      uniqueFeatures: ['Boucles temporelles', 'Dette chronologique', 'Paradoxes punitifs']
    },
    
    // PILIER TOPOS - Priorité Alpha
    {
      id: 5,
      name: 'Prison Planétaire',
      pillarType: 'TOPOS', 
      priorityLevel: 'ALPHA',
      description: 'Un monde entier transformé en prison maximale avec géographie impossible',
      escapeCondition: 'Découvrir les coordonnées impossibles menant hors de l\'univers carcéral',
      developmentStatus: { conceptual: 85, technical: 60, narrative: 70, gameplay: 45, overall: 65 },
      visionaryCount: 156,
      stabilityIndex: 0.67,
      uniqueFeatures: ['Continents-niveaux', 'Géographie piège', 'Espaces paradoxaux']
    },

    // PILIER MAYA - Priorité Alpha  
    {
      id: 6,
      name: 'Prison Onirique',
      pillarType: 'MAYA',
      priorityLevel: 'ALPHA', 
      description: 'Univers onirique où les prisonniers croient vivre leur vraie vie',
      escapeCondition: 'Atteindre la lucidité parfaite et briser l\'illusion depuis l\'intérieur',
      developmentStatus: { conceptual: 90, technical: 75, narrative: 80, gameplay: 65, overall: 77.5 },
      visionaryCount: 203,
      stabilityIndex: 0.34,
      uniqueFeatures: ['Règles fluctuantes', 'Rêves imbriqués', 'Lucidité dangereuse']
    },

    // PILIER MAYA - Priorité Beta
    {
      id: 12,
      name: 'Prison Psychologique', 
      pillarType: 'MAYA',
      priorityLevel: 'BETA',
      description: 'Monde où les peurs et phobies prennent forme physique',
      escapeCondition: 'Confronter et transcender toutes ses terreurs fondamentales',
      developmentStatus: { conceptual: 75, technical: 40, narrative: 60, gameplay: 30, overall: 51.25 },
      visionaryCount: 134,
      stabilityIndex: 0.42,
      uniqueFeatures: ['Peurs matérialisées', 'Thérapie forcée', 'Courage quantifié']
    },

    {
      id: 13, 
      name: 'Prison Émotionnelle',
      pillarType: 'MAYA',
      priorityLevel: 'BETA',
      description: 'Les émotions des prisonniers modifient physiquement l\'environnement',
      escapeCondition: 'Atteindre l\'équilibre émotionnel parfait ou accepter le chaos',
      developmentStatus: { conceptual: 70, technical: 35, narrative: 55, gameplay: 25, overall: 46.25 },
      visionaryCount: 98,
      stabilityIndex: 0.18,
      uniqueFeatures: ['Architecture émotionnelle', 'Météo des sentiments', 'Résonance affective']
    },

    // PILIER LOGOS - Priorité Beta
    {
      id: 36,
      name: 'Prison de l\'Absurde',
      pillarType: 'LOGOS',
      priorityLevel: 'BETA',
      description: 'Monde aux règles incohérentes et logique inversée',
      escapeCondition: 'Embrasser parfaitement l\'illogique ou restaurer la raison universelle',
      developmentStatus: { conceptual: 80, technical: 50, narrative: 65, gameplay: 40, overall: 58.75 },
      visionaryCount: 76,
      stabilityIndex: 0.05,
      uniqueFeatures: ['Anti-logique', 'Contradictions créatrices', 'Chaos ordonné']
    },

    // PILIER ANANKE - Priorité Gamma
    {
      id: 26,
      name: 'Prison Mythologique',
      pillarType: 'ANANKE',
      priorityLevel: 'GAMMA',
      description: 'Panthéons divins imposant épreuves héroïques prédestinées',
      escapeCondition: 'Accomplir une quête qui transcende tous les mythes ou devenir un mythe',
      developmentStatus: { conceptual: 60, technical: 25, narrative: 45, gameplay: 15, overall: 36.25 },
      visionaryCount: 187,
      stabilityIndex: 0.78,
      uniqueFeatures: ['Épreuves divines', 'Destins héroïques', 'Panthéon actif']
    },

    {
      id: 38,
      name: 'Prison des Anges Déchus',
      pillarType: 'ANANKE', 
      priorityLevel: 'GAMMA',
      description: 'Purgatoire où anges et démons se battent éternellement',
      escapeCondition: 'Réconcilier le divin et le démoniaque ou choisir la transcendance',
      developmentStatus: { conceptual: 55, technical: 20, narrative: 40, gameplay: 10, overall: 31.25 },
      visionaryCount: 234,
      stabilityIndex: 0.89,
      uniqueFeatures: ['Guerre éternelle', 'Jugement divin', 'Rédemption impossible']
    }
  ];

  // Calculs des métriques globales
  const metrics = useMemo(() => {
    const totalPrisons = prisons.length;
    const totalVisionaries = prisons.reduce((sum, p) => sum + (p.visionaryCount || 0), 0);
    const avgStability = prisons.reduce((sum, p) => sum + (p.stabilityIndex || 0), 0) / totalPrisons;
    const avgDevelopment = prisons.reduce((sum, p) => sum + p.developmentStatus.overall, 0) / totalPrisons;
    
    const pillarCounts = pillars.map(pillar => ({
      ...pillar,
      count: prisons.filter(p => p.pillarType === pillar.type).length,
      avgStability: prisons.filter(p => p.pillarType === pillar.type)
        .reduce((sum, p, i, arr) => sum + (p.stabilityIndex || 0) / arr.length, 0)
    }));

    return {
      totalPrisons,
      totalVisionaries,
      avgStability,
      avgDevelopment,
      pillarCounts
    };
  }, [prisons, pillars]);

  // Filtrage des prisons
  const filteredPrisons = useMemo(() => {
    return prisons.filter(prison => {
      if (selectedPillar && prison.pillarType !== selectedPillar) return false;
      if (selectedPriority && prison.priorityLevel !== selectedPriority) return false;
      return true;
    });
  }, [prisons, selectedPillar, selectedPriority]);

  // Fonction pour obtenir la couleur du pilier
  const getPillarColor = (pillarType: PillarType) => {
    return pillars.find(p => p.type === pillarType)?.color || 'text-gray-400 bg-gray-900/20';
  };

  // Fonction pour obtenir le statut de développement
  const getStatusColor = (overall: number) => {
    if (overall >= 80) return 'text-green-400 bg-green-900/20';
    if (overall >= 60) return 'text-yellow-400 bg-yellow-900/20';
    if (overall >= 40) return 'text-orange-400 bg-orange-900/20';
    return 'text-red-400 bg-red-900/20';
  };

  const getPriorityIcon = (priority: PriorityLevel) => {
    switch (priority) {
      case 'ALPHA': return <StarIcon className="w-4 h-4 text-purple-400" />;
      case 'BETA': return <ArrowTrendingUpIcon className="w-4 h-4 text-blue-400" />;
      case 'GAMMA': return <ChartBarIcon className="w-4 h-4 text-yellow-400" />;
      default: return <ExclamationTriangleIcon className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header avec métriques globales */}
      <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-700/50">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Registre des Prisons Ever Prisoners</h2>
            <p className="text-gray-400">48 Prisons organisées selon les 7 Piliers de la Captivité</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('overview')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'overview' ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Vue d'ensemble
            </button>
            <button
              onClick={() => setViewMode('pillars')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'pillars' ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Par Piliers
            </button>
            <button
              onClick={() => setViewMode('priorities')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                viewMode === 'priorities' ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              Par Priorités
            </button>
          </div>
        </div>

        {/* Métriques globales */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gray-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-purple-400">{metrics.totalPrisons}</div>
            <div className="text-sm text-gray-400">Prisons Totales</div>
          </div>
          <div className="bg-gray-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-cyan-400">{metrics.totalVisionaries}</div>
            <div className="text-sm text-gray-400">Visionnaires (≈2%)</div>
          </div>
          <div className="bg-gray-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-yellow-400">{(metrics.avgStability * 100).toFixed(1)}%</div>
            <div className="text-sm text-gray-400">Stabilité Moyenne</div>
          </div>
          <div className="bg-gray-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-green-400">{metrics.avgDevelopment.toFixed(1)}%</div>
            <div className="text-sm text-gray-400">Développement Moyen</div>
          </div>
        </div>
      </div>

      {/* Vue d'ensemble - Piliers */}
      {viewMode === 'overview' && (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-white">Les 7 Piliers de la Captivité</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              const pillarData = metrics.pillarCounts.find(pc => pc.type === pillar.type);
              return (
                <motion.div
                  key={pillar.type}
                  className={`p-6 rounded-xl border border-gray-700/50 cursor-pointer transition-all hover:border-gray-600/70 ${pillar.color}`}
                  onClick={() => {
                    setSelectedPillar(pillar.type);
                    setViewMode('pillars');
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <Icon className="w-8 h-8" />
                    <div>
                      <h4 className="text-lg font-semibold text-white">{pillar.name}</h4>
                      <p className="text-sm opacity-80">{pillar.guardian}</p>
                    </div>
                  </div>
                  <p className="text-sm mb-4 opacity-90">{pillar.description}</p>
                  <div className="flex justify-between text-sm">
                    <span>Prisons: {pillarData?.count || 0}</span>
                    <span>Stabilité: {((pillarData?.avgStability || 0) * 100).toFixed(1)}%</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Filtres pour les vues détaillées */}
      {(viewMode === 'pillars' || viewMode === 'priorities') && (
        <div className="flex flex-wrap gap-4 p-4 bg-gray-800/50 rounded-lg">
          {viewMode === 'pillars' && (
            <>
              <button
                onClick={() => setSelectedPillar(null)}
                className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                  !selectedPillar ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                Tous les Piliers
              </button>
              {pillars.map(pillar => (
                <button
                  key={pillar.type}
                  onClick={() => setSelectedPillar(pillar.type)}
                  className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                    selectedPillar === pillar.type ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {pillar.name}
                </button>
              ))}
            </>
          )}
          
          {viewMode === 'priorities' && (
            <>
              <button
                onClick={() => setSelectedPriority(null)}
                className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                  !selectedPriority ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                Toutes les Priorités
              </button>
              {['ALPHA', 'BETA', 'GAMMA', 'DELTA', 'OMEGA'].map(priority => (
                <button
                  key={priority}
                  onClick={() => setSelectedPriority(priority as PriorityLevel)}
                  className={`px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${
                    selectedPriority === priority ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {getPriorityIcon(priority as PriorityLevel)}
                  Phase {priority}
                </button>
              ))}
            </>
          )}
        </div>
      )}

      {/* Liste des prisons filtrées */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${selectedPillar}-${selectedPriority}`}
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {filteredPrisons.map((prison) => (
            <motion.div
              key={prison.id}
              className={`p-6 rounded-xl border border-gray-700/50 ${getPillarColor(prison.pillarType)} hover:border-gray-600/70 transition-all`}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-mono text-gray-400">#{prison.id}</span>
                    <h3 className="text-xl font-bold text-white">{prison.name}</h3>
                    <div className="flex items-center gap-1">
                      {getPriorityIcon(prison.priorityLevel)}
                      <span className="text-sm text-gray-400">{prison.priorityLevel}</span>
                    </div>
                  </div>
                  <p className="text-gray-300 mb-3">{prison.description}</p>
                  
                  {showDetails && (
                    <div className="space-y-2 text-sm">
                      <div className="text-gray-400">
                        <strong className="text-white">Condition d'évasion:</strong> {prison.escapeCondition}
                      </div>
                      {prison.uniqueFeatures && (
                        <div className="text-gray-400">
                          <strong className="text-white">Caractéristiques:</strong> {prison.uniqueFeatures.join(', ')}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="text-right space-y-2 ml-4">
                  <div className={`px-3 py-1 rounded-full text-sm ${getStatusColor(prison.developmentStatus.overall)}`}>
                    {prison.developmentStatus.overall.toFixed(1)}% Développé
                  </div>
                  {prison.visionaryCount && (
                    <div className="text-sm text-gray-400">
                      {prison.visionaryCount} Visionnaires
                    </div>
                  )}
                  {prison.stabilityIndex !== undefined && (
                    <div className="text-sm text-gray-400">
                      Stabilité: {(prison.stabilityIndex * 100).toFixed(1)}%
                    </div>
                  )}
                </div>
              </div>

              {/* Barre de progression du développement */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-400">
                  <span>Progression Développement</span>
                  <span>{prison.developmentStatus.overall.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${prison.developmentStatus.overall}%` }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Toggle pour les détails */}
      <div className="flex justify-center">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
        >
          {showDetails ? 'Masquer' : 'Afficher'} les détails
        </button>
      </div>
    </div>
  );
};

export default PrisonRegistryViewer;