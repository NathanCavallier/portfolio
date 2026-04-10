-- Extension des données pour le Registre des 48 Prisons
-- Intégration avec les 7 Piliers de la Captivité

-- ====================================
-- PILIERS DE LA CAPTIVITÉ
-- ====================================

INSERT INTO factions (name, ideology, control_percentage, description) VALUES
-- Gardiens des Piliers
('L''Horloger Cosmique', 'Maîtrise du Temps Absolu', 100.0, 'Gardien du Pilier Chronos, personnification du temps devenu conscient'),
('Le Sénat Éternel', 'Hiérarchie Sociale Parfaite', 85.0, 'Gardiens du Pilier Polis, maintenant l''ordre social absolu'),
('Les Archivistes du Verbe', 'Vérité Linguistique', 90.0, 'Gardiens du Pilier Logos, maîtres des mots et de la logique'),
('La Biomasse Consciente', 'Évolution Dirigée', 78.0, 'Gardien du Pilier Soma, écosystème vivant et pensant'),
('Les Tisseuses de Destin', 'Prophétie Inéluctable', 95.0, 'Gardiens du Pilier Ananké, écrivent les destins de tous'),
('L''Oeil de Maya', 'Illusion Totale', 88.0, 'Gardien du Pilier Maya, maître des perceptions et des rêves'),
('L''Architecte Infini', 'Géométrie Parfaite', 92.0, 'Gardien du Pilier Topos, créateur d''espaces impossibles');

-- Prisons Priority Alpha avec mécaniques avancées
INSERT INTO prisons (name, primary_law, escape_condition, resource_cost, description, pillar_type, priority_level) VALUES

-- PILIER CHRONOS
('Prison du Temps', 
'Le temps est fragmenté et weaponisé - chaque seconde vécue devient une dette éternelle', 
'Créer un Moment Zéro qui n''a jamais existé et transcender la temporalité',
'{"temporal_fragments": 1000, "paradox_energy": 500, "chronos_keys": 3}',
'Fragment temporel où passé, présent et futur coexistent. Les prisonniers doivent naviguer dans les flux temporels chaotiques tout en évitant les paradoxes punitifs. L''Horloger Cosmique surveille chaque seconde vécue.',
'CHRONOS', 'ALPHA'),

-- PILIER TOPOS  
('Prison Planétaire',
'Un monde entier conçu comme une cage - l''évasion nécessite de transcender l''espace physique',
'Découvrir les coordonnées impossibles qui mènent hors de l''univers carcéral',
'{"cosmic_energy": 2000, "dimensional_keys": 5, "void_essence": 100}',
'Une planète entière transformée en prison maximale. Chaque continent représente un niveau de sécurité différent. L''Architecte Infini a conçu une géographie où chaque chemin mène à un autre piège spatial.',
'TOPOS', 'ALPHA'),

-- PILIER MAYA
('Prison Onirique',
'La réalité est un rêve éternel - réveillez-vous ou devenez fou',
'Atteindre la lucidité parfaite et briser l''illusion depuis l''intérieur',
'{"dream_fragments": 777, "lucidity_crystals": 12, "reality_anchors": 3}',
'Un univers onirique aux règles fluctuantes où les prisonniers croient vivre leur vraie vie. L''Oeil de Maya tisse des rêves si parfaits que la distinction entre réel et imaginaire disparaît. Certains préfèrent ne jamais se réveiller.',
'MAYA', 'ALPHA');

-- ====================================
-- SYSTÈMES AVANCÉS PRIORITY ALPHA
-- ====================================

-- Stack de Lois pour Prison du Temps
INSERT INTO law_stacks (prison_id, axiom_title, axiom_content, local_laws, interpretations, conflicts, stability_index, enforcement_level) 
SELECT p.id, 
'Axiome de Chronos', 
'Le temps n''est plus linéaire. Il est fragmenté, weaponisé, et chaque seconde vécue devient une dette éternelle.',
'[
  {"title": "Loi de la Dette Temporelle", "content": "Chaque action génère une dette chronologique qui doit être remboursée", "weight": 0.9},
  {"title": "Interdiction des Paradoxes", "content": "Créer une contradiction temporelle déclenche des sanctions cosmiques", "weight": 0.8},
  {"title": "Conservation Temporelle", "content": "Le temps volé à autrui doit être rendu avec intérêts", "weight": 0.7}
]'::jsonb,
'[
  {"faction": "Chronophages", "interpretation": "Le temps est une ressource à consommer", "influence_weight": 0.6},
  {"faction": "Fixistes", "interpretation": "Seuls les moments parfaits méritent d''exister", "influence_weight": 0.4}
]'::jsonb,
'[
  {"type": "Paradoxe Temporel", "description": "Les Paradoxeurs créent délibérément des contradictions", "active": true, "impact_level": 8},
  {"type": "Guerre des Âges", "description": "Conflit entre différentes époques coexistantes", "active": true, "impact_level": 9}
]'::jsonb,
0.23, 8
FROM prisons p WHERE p.name = 'Prison du Temps';

-- Économie des Ressources pour Prison du Temps  
INSERT INTO resource_pools (prison_id, resource_type, current_amount, maximum_capacity, replenishment_rate, market_demand)
SELECT p.id, 'temporal_fragments', 15420, 50000, 12.5, 0.87
FROM prisons p WHERE p.name = 'Prison du Temps'
UNION ALL
SELECT p.id, 'chronos_keys', 3, 12, 0.1, 0.95  
FROM prisons p WHERE p.name = 'Prison du Temps'
UNION ALL
SELECT p.id, 'paradox_energy', 847, 2000, -5.2, 0.76
FROM prisons p WHERE p.name = 'Prison du Temps';

-- Conversions de Ressources Temporelles
INSERT INTO resource_conversions (prison_id, input_resources, output_resources, base_rate, success_rate, conditions, transaction_hash)
SELECT p.id,
'{"temporal_fragments": 100, "memory_essence": 50}'::jsonb,
'{"chronos_key": 1}'::jsonb, 
0.15, 0.78,
'["temporal_stability > 0.3", "no_active_paradox", "horloger_blessing"]',
md5('time_key_creation_' || extract(epoch from now()))
FROM prisons p WHERE p.name = 'Prison du Temps';

-- Nexus Network pour Prisons Alpha
INSERT INTO nexus_points (prison_id, nexus_type, destination_id, base_cost, access_level, anomaly_detected, last_used)
SELECT p1.id, 'TEMPORAL_RIFT', p2.id, 
'{"temporal_fragments": 500, "paradox_energy": 200}'::jsonb,
'restricted', false, NOW() - INTERVAL '3 days'
FROM prisons p1, prisons p2 
WHERE p1.name = 'Prison du Temps' AND p2.name = 'Prison Planétaire'
UNION ALL
SELECT p1.id, 'DREAM_BRIDGE', p2.id,
'{"dream_fragments": 300, "lucidity_crystals": 5}'::jsonb, 
'private', true, NOW() - INTERVAL '12 hours'
FROM prisons p1, prisons p2
WHERE p1.name = 'Prison du Temps' AND p2.name = 'Prison Onirique';

-- ====================================
-- VISIONNAIRES 2% - DISTRIBUTION AVANCÉE
-- ====================================

-- Personnages Visionnaires Emblématiques
INSERT INTO characters (name, faction_id, power_level, background, visionary_abilities, prison_id) VALUES

-- Prison du Temps - Visionnaires Temporels
('Cassandra la Prophétesse Maudite', 
 (SELECT id FROM factions WHERE name = 'L''Horloger Cosmique'),
 1.23, 
 'Oracle grecque condamnée à prédire des vérités ignorées. Vit tous les futurs possibles simultanément.',
 '{
   "temporal_sight": {"mastery_level": 9, "energy_cost": 120, "success_rate": 0.95},
   "prophetic_vision": {"mastery_level": 8, "energy_cost": 200, "success_rate": 0.78},
   "paradox_immunity": {"mastery_level": 6, "energy_cost": 50, "success_rate": 0.89}
 }'::jsonb,
 (SELECT id FROM prisons WHERE name = 'Prison du Temps')),

('Thomas l''Éternel Retardataire',
 (SELECT id FROM factions WHERE name = 'L''Horloger Cosmique'), 
 0.89,
 'Homme toujours en retard, arrive systématiquement un moment trop tard pour changer les événements cruciaux.',
 '{
   "temporal_echo": {"mastery_level": 4, "energy_cost": 80, "success_rate": 0.65},
   "delayed_intervention": {"mastery_level": 7, "energy_cost": 150, "success_rate": 0.45},
   "consequence_witness": {"mastery_level": 9, "energy_cost": 30, "success_rate": 0.99}
 }'::jsonb,
 (SELECT id FROM prisons WHERE name = 'Prison du Temps')),

-- Prison Planétaire - Visionnaires Spatiaux  
('L''Arpenteur de l''Impossible',
 (SELECT id FROM factions WHERE name = 'L''Architecte Infini'),
 1.67,
 'Géomètre qui découvre les failles dans l''architecture carcérale planétaire. Peut percevoir les dimensions cachées.',
 '{
   "dimensional_sight": {"mastery_level": 8, "energy_cost": 180, "success_rate": 0.82},
   "space_folding": {"mastery_level": 6, "energy_cost": 300, "success_rate": 0.67},
   "impossible_navigation": {"mastery_level": 9, "energy_cost": 220, "success_rate": 0.91}
 }'::jsonb,
 (SELECT id FROM prisons WHERE name = 'Prison Planétaire')),

-- Prison Onirique - Visionnaires du Rêve
('L''Architecte des Songes',
 (SELECT id FROM factions WHERE name = 'L''Oeil de Maya'),
 1.94,
 'Créateur de rêves lucides qui aide les autres à distinguer réalité et illusion. Maître de la lucidité parfaite.',
 '{
   "dream_weaving": {"mastery_level": 10, "energy_cost": 250, "success_rate": 0.98},
   "lucidity_induction": {"mastery_level": 8, "energy_cost": 120, "success_rate": 0.85},
   "reality_anchor": {"mastery_level": 7, "energy_cost": 400, "success_rate": 0.73}
 }'::jsonb,
 (SELECT id FROM prisons WHERE name = 'Prison Onirique'));

-- ====================================
-- DONNÉES ANALYTICS ET MÉTRIQUES
-- ====================================

-- Distribution des Niveaux Visionnaires par Prison
INSERT INTO visionary_distribution (prison_id, total_population, visionary_count, level_distribution)
SELECT p.id, 125000, 2500,
'[
  {"level": "Émergent", "count": 1875, "percentage": 0.0150},
  {"level": "Accompli", "count": 500, "percentage": 0.0040}, 
  {"level": "Maître", "count": 100, "percentage": 0.0008},
  {"level": "Transcendant", "count": 25, "percentage": 0.0002}
]'::jsonb
FROM prisons p WHERE p.priority_level = 'ALPHA';

-- Mécanismes d'Équilibrage Actifs
INSERT INTO balance_mechanisms (prison_id, mechanism_type, effectiveness, side_effects, cost_multiplier)
SELECT p.id, 'cosmic_exhaustion', 0.78, 'Épuisement énergétique progressif', 1.5
FROM prisons p WHERE p.pillar_type = 'CHRONOS'
UNION ALL  
SELECT p.id, 'social_pressure', 0.65, 'Rejet de la population normale', 2.1
FROM prisons p WHERE p.pillar_type = 'TOPOS'
UNION ALL
SELECT p.id, 'reality_feedback', 0.89, 'Confusion perception/réalité', 1.8  
FROM prisons p WHERE p.pillar_type = 'MAYA';

-- ====================================
-- INTÉGRATION SYSTÈME TECHNIQUE
-- ====================================

-- Mise à jour des schémas pour supporter les 48 prisons
ALTER TABLE prisons ADD COLUMN IF NOT EXISTS pillar_type VARCHAR(20);
ALTER TABLE prisons ADD COLUMN IF NOT EXISTS priority_level VARCHAR(10);
ALTER TABLE law_stacks ADD COLUMN IF NOT EXISTS pillar_influence DECIMAL(3,2) DEFAULT 1.0;
ALTER TABLE characters ADD COLUMN IF NOT EXISTS visionary_rank VARCHAR(20);

-- Index pour optimiser les requêtes par Pilier
CREATE INDEX IF NOT EXISTS idx_prisons_pillar ON prisons(pillar_type);
CREATE INDEX IF NOT EXISTS idx_prisons_priority ON prisons(priority_level);

-- Trigger pour maintenir la cohérence des 2%
CREATE OR REPLACE FUNCTION check_visionary_percentage()
RETURNS TRIGGER AS $$
DECLARE
    total_pop INTEGER;
    visionary_count INTEGER;  
    percentage DECIMAL(5,4);
BEGIN
    SELECT total_population INTO total_pop FROM visionary_distribution WHERE prison_id = NEW.prison_id;
    SELECT COUNT(*) INTO visionary_count FROM characters WHERE prison_id = NEW.prison_id AND power_level > 0;
    
    percentage := (visionary_count::DECIMAL / total_pop) * 100;
    
    IF percentage > 2.0 THEN
        RAISE EXCEPTION 'Visionary percentage cannot exceed 2%%. Current: %%, Total Population: %%, Visionaries: %%', percentage, total_pop, visionary_count;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER IF NOT EXISTS enforce_visionary_limit
    BEFORE INSERT OR UPDATE ON characters
    FOR EACH ROW
    WHEN (NEW.power_level > 0)
    EXECUTE FUNCTION check_visionary_percentage();

-- Vue pour Analytics des Piliers
CREATE OR REPLACE VIEW pillar_analytics AS
SELECT 
    p.pillar_type,
    p.priority_level,
    COUNT(*) as prison_count,
    AVG(ls.stability_index) as avg_stability,
    SUM(vd.visionary_count) as total_visionaries,
    ROUND(AVG(vd.visionary_count::DECIMAL / vd.total_population * 100), 4) as avg_visionary_percentage
FROM prisons p
LEFT JOIN law_stacks ls ON p.id = ls.prison_id  
LEFT JOIN visionary_distribution vd ON p.id = vd.prison_id
GROUP BY p.pillar_type, p.priority_level
ORDER BY p.priority_level, p.pillar_type;