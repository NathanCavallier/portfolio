-- Extension des données Ever Prisoners avec mécaniques techniques avancées

-- Insertion de données pour les stacks de lois (tables hypothétiques, à créer si nécessaire)

-- Stack de lois pour Prison Primordiale
INSERT INTO law_stacks (prison_id, axiom_id, stability_rating) VALUES 
(1, 1, 0.73);

INSERT INTO axioms (id, name, fundamental_principle, immutable, enforcement_mechanism, violation_consequences, priority) VALUES 
(1, 'Axiome de Perpétuité', 'Rien ne peut être définitivement détruit, seulement transformé', true, 'Lois physiques inhérentes', '{"temporal_backlash": "high", "reality_stress": 8, "karmic_debt": true}', 1);

INSERT INTO local_laws (law_stack_id, name, description, derived_from_axiom, enforcement_level, exceptions, created_by_faction_id) VALUES 
(1, 'Loi de Conservation Énergétique', 'Toute énergie utilisée doit être compensée par une source équivalente', true, 9, '["Urgences vitales", "Rituels de passage"]', 1),
(1, 'Restriction des Matériaux Temporels', 'Les objets du passé ou du futur ne peuvent être détruits', true, 7, '["Autorisation du Conseil", "Auto-défense"]', 1);

-- Économie des ressources avancée
UPDATE prisons SET 
  hard_resources = '["Matières Cristallisées", "Structures Architecturales", "Outils Anciens"]',
  soft_resources = '["Fragments de Mémoire", "Essence Temporelle", "Connaissances Perdues"]',
  local_currencies = '{
    "temporal_coins": {
      "base_value": 1.0,
      "inflation_rate": 0.023,
      "controlled_by": "Chronarques"
    },
    "memory_shards": {
      "base_value": 0.34,
      "scarcity_multiplier": 2.1,
      "controlled_by": "Collecteurs"
    }
  }'
WHERE id = 1;

-- Nexus avec coûts sophistiqués  
INSERT INTO nexus (from_prison_id, to_prison_id, nexus_type, access_requirements, passage_cost, description, is_bidirectional, is_active) VALUES 
(1, 2, 'portal', 
  '[
    {"type": "power_level", "description": "Niveau visionnaire minimum", "required_value": 0.05},
    {"type": "resource", "description": "Essence temporelle", "required_value": 150}
  ]',
  '{
    "base_cost": {"energy": 150, "memory_fragments": 2},
    "dynamic_multipliers": {
      "traffic_factor": 1.2,
      "stability_factor": 0.8,
      "time_factor": 1.0
    }
  }',
  'Portail arcanique reliant les deux premières prisons-royaumes',
  true,
  true),
(2, 3, 'temporal_rift',
  '[
    {"type": "knowledge", "description": "Maîtrise des Flux Temporels", "required_value": "intermediate"},
    {"type": "relationship", "description": "Autorisation du Conseil Temporel", "required_value": "approved"}
  ]',
  '{
    "base_cost": {"temporal_essence": 500, "energy": 300},
    "dynamic_multipliers": {
      "traffic_factor": 0.8,
      "stability_factor": 1.8,
      "time_factor": 2.1
    }
  }',
  'Faille temporelle instable vers la Prison du Temps',
  false,
  true);

-- Système visionnaire 2% avec données détaillées
INSERT INTO characters (name, type, current_prison_id, is_visionary, visionary_percentage, abilities, awareness_level) VALUES 
('Aria la Tisseuse', 'visionary', 1, true, 1.23, 
  '{
    "known_abilities": [
      {
        "id": "reality_weaving",
        "name": "Tissage de Réalité", 
        "category": "creation",
        "mastery_level": 7,
        "energy_cost": 180,
        "success_rate": 0.89,
        "times_used": 156
      },
      {
        "id": "temporal_sight",
        "name": "Vision Temporelle",
        "category": "perception", 
        "mastery_level": 4,
        "energy_cost": 120,
        "success_rate": 0.65,
        "times_used": 23
      }
    ],
    "max_energy": 450,
    "current_energy": 234,
    "fatigue_level": 0.52,
    "cost_modifiers": {
      "base_multiplier": 0.85,
      "trauma_penalty": 1.2,
      "enhancement_bonus": 0.9
    }
  }',
  5),
('Kael l''Observateur', 'visionary', 1, true, 0.34,
  '{
    "known_abilities": [
      {
        "id": "enhanced_perception",
        "name": "Perception Augmentée",
        "category": "perception",
        "mastery_level": 3,
        "energy_cost": 25,
        "success_rate": 0.92,
        "times_used": 67
      }
    ],
    "max_energy": 120,
    "current_energy": 89,
    "fatigue_level": 0.24,
    "cost_modifiers": {
      "base_multiplier": 1.1,
      "trauma_penalty": 1.0,
      "enhancement_bonus": 1.0
    }
  }',
  3);

-- Mécaniques de jeu avancées pour les conversions de ressources
INSERT INTO game_mechanics (name, category, prison_id, input_resources, output_results, conversion_rates, conditions, description) VALUES 
('Cristallisation Mnésique', 'resource_conversion', 1, 
  '{"memory_fragments": 5, "temporal_essence": 100}',
  '{"crystallized_matter": 2}',
  '{"base_rate": 0.87, "efficiency_factors": ["visionary_presence", "temporal_alignment"]}',
  '["minimum_knowledge_level", "safe_environment"]',
  'Processus de transformation des souvenirs en matière solide utilisable'),
('Distillation Temporelle', 'resource_conversion', 1,
  '{"crystallized_matter": 10}',
  '{"temporal_essence": 250}',
  '{"base_rate": 1.2, "success_rate": 0.78}',
  '["temporal_stability", "expert_supervision"]',
  'Extraction d''essence temporelle à partir de matières cristallisées');

-- Événements liés aux mécaniques avancées
INSERT INTO events (name, event_type, prison_id, chronology_order, description, consequences, primary_characters, involved_factions) VALUES 
('L''Éveil d''Aria', 'revelation', 1, 1, 
  'Première manifestation des pouvoirs de tissage de réalité d''Aria, bouleversant l''équilibre local des forces visionnaires.',
  '{
    "power_shift": "major",
    "new_abilities_discovered": 2,
    "faction_tensions": "increased",
    "reality_stability": "decreased_locally"
  }',
  '[1]',
  '[1, 2]'),
('Instabilité du Nexus Temporel', 'cataclysm', 2, 2,
  'Anomalie majeure dans la faille temporelle reliant les prisons, causant des distorsions spatio-temporelles.',
  '{
    "nexus_stability": "critical",
    "passage_cost_multiplier": 3.5,
    "temporal_echoes": "active",
    "emergency_protocols": "engaged"
  }',
  '[2]',
  '[3, 4]');

-- Artefacts liés aux mécaniques
INSERT INTO artifacts (name, type, prison_id, powers, costs, limitations, origin_story, is_central) VALUES 
('Codex des Lois Primordiales', 'anchor', 1,
  '["law_interpretation", "axiom_reinforcement", "legal_precedent_creation"]',
  '{"energy_per_use": 50, "knowledge_requirement": "legal_expertise"}',
  '{"usage_frequency": "once_per_day", "requires_consensus": true}',
  'Artefact fondateur contenant les axiomes originaux de la prison, créé lors de sa formation.',
  true),
('Sphère d''Équilibrage Visionnaire', 'tool', 1,
  '["power_regulation", "energy_redistribution", "fatigue_management"]',
  '{"temporal_essence": 200, "continuous_monitoring": true}',
  '{"max_visionaries_affected": 10, "requires_expert_operator": true}',
  'Dispositif créé par les premiers Visionnaires pour maintenir l''équilibre des pouvoirs à 2%.',
  false);

-- Mise à jour des factions avec leurs rôles dans les mécaniques
UPDATE factions SET 
  goals = '["Maintien de l''équilibre des lois", "Résolution des conflits légaux", "Protection des axiomes fondamentaux"]',
  methods = '["Médiation", "Interprétation légale", "Enforcement sélectif"]',
  resources = '["Accès au Codex des Lois", "Autorité légale", "Réseau d''informateurs"]'
WHERE name = 'Gardiens de l''Équilibre';

-- Ajout de données pour les relations between characters (mentors visionnaires)
INSERT INTO character_relationships (character_id, related_character_id, relationship_type, strength, is_known, notes) VALUES 
(1, 2, 'mentor', 8, true, 'Aria guide Kael dans l''apprentissage du contrôle visionnaire'),
(2, 1, 'student', 8, true, 'Kael apprend les techniques avancées sous la supervision d''Aria');

-- Vues pour les analytics des mécaniques
CREATE OR REPLACE VIEW visionary_power_distribution AS
SELECT 
    p.name AS prison_name,
    COUNT(c.id) AS total_visionaries,
    ROUND(AVG(c.visionary_percentage), 3) AS avg_power_level,
    COUNT(CASE WHEN c.visionary_percentage BETWEEN 0.01 AND 0.25 THEN 1 END) AS emergent_count,
    COUNT(CASE WHEN c.visionary_percentage BETWEEN 0.26 AND 0.75 THEN 1 END) AS accomplished_count,
    COUNT(CASE WHEN c.visionary_percentage BETWEEN 0.76 AND 1.50 THEN 1 END) AS master_count,
    COUNT(CASE WHEN c.visionary_percentage BETWEEN 1.51 AND 2.00 THEN 1 END) AS transcendent_count
FROM prisons p
LEFT JOIN characters c ON p.id = c.current_prison_id AND c.is_visionary = TRUE
GROUP BY p.id, p.name;

CREATE OR REPLACE VIEW nexus_efficiency_metrics AS
SELECT 
    n.id,
    p1.name AS from_prison,
    p2.name AS to_prison,
    n.nexus_type,
    n.is_active,
    CASE 
        WHEN n.passage_cost::json->>'base_cost' IS NOT NULL THEN 
            ROUND((n.passage_cost::json->'dynamic_multipliers'->>'stability_factor')::numeric, 2)
        ELSE 1.0 
    END AS stability_factor,
    CASE 
        WHEN n.passage_cost::json->>'base_cost' IS NOT NULL THEN 
            ROUND((n.passage_cost::json->'dynamic_multipliers'->>'traffic_factor')::numeric, 2)
        ELSE 1.0 
    END AS traffic_factor
FROM nexus n
JOIN prisons p1 ON n.from_prison_id = p1.id
JOIN prisons p2 ON n.to_prison_id = p2.id;

CREATE OR REPLACE VIEW resource_conversion_analytics AS
SELECT 
    gm.name AS conversion_name,
    p.name AS prison_name,
    gm.input_resources,
    gm.output_results,
    gm.conversion_rates,
    gm.created_at
FROM game_mechanics gm
JOIN prisons p ON gm.prison_id = p.id
WHERE gm.category = 'resource_conversion'
ORDER BY gm.created_at DESC;