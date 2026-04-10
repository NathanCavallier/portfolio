-- Ever Prisoners Database Schema
-- Modèle de données pour le Codex Vault

-- Table des Prisons (Prisons-Royaumes)
CREATE TABLE prisons (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    codename VARCHAR(100) NOT NULL UNIQUE, -- Code technique (ex: "primordial", "time", "linguistic")
    
    -- Loi directrice et règles
    core_law VARCHAR(500) NOT NULL,
    derived_rules JSONB, -- Array de règles dérivées
    
    -- Ressources et économie
    hard_resources JSONB, -- Array des ressources physiques
    soft_resources JSONB, -- Array des ressources symboliques
    local_currencies JSONB, -- Monnaies et leur conversion
    
    -- Structure physique et sociale
    geography TEXT,
    climate VARCHAR(255),
    population_estimate INTEGER,
    social_structure JSONB,
    
    -- Artefacts et infrastructures
    central_artifacts JSONB,
    infrastructures JSONB,
    
    -- Mécaniques de jeu
    visionary_powers JSONB, -- Pouvoirs contextuels des Visionnaires
    escape_mechanism TEXT, -- Description de la méta-énigme d'évasion
    escape_cost JSONB, -- Coûts de l'évasion
    
    -- Métadonnées
    priority_level INTEGER DEFAULT 5, -- 1=haute, 5=basse
    development_status VARCHAR(50) DEFAULT 'concept', -- concept, design, development, complete
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des Nexus (Connexions entre prisons)
CREATE TABLE nexus (
    id SERIAL PRIMARY KEY,
    from_prison_id INTEGER REFERENCES prisons(id),
    to_prison_id INTEGER REFERENCES prisons(id),
    
    nexus_type VARCHAR(100), -- portal, dream, mirror, ritual, equation
    access_requirements JSONB, -- Conditions d'accès
    passage_cost JSONB, -- Coût du passage
    
    description TEXT,
    is_bidirectional BOOLEAN DEFAULT TRUE,
    is_active BOOLEAN DEFAULT TRUE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(from_prison_id, to_prison_id, nexus_type)
);

-- Table des Factions
CREATE TABLE factions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    category VARCHAR(100), -- maintenance, subversion, exploitation, metastability
    
    goals JSONB, -- Objectifs de la faction
    methods JSONB, -- Méthodes utilisées
    resources JSONB, -- Ressources contrôlées
    
    alignment VARCHAR(50), -- lawful, chaotic, neutral, evil, good
    power_level INTEGER DEFAULT 3, -- 1=faible, 5=très puissant
    
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table de liaison Prisons-Factions (présence des factions par prison)
CREATE TABLE prison_factions (
    id SERIAL PRIMARY KEY,
    prison_id INTEGER REFERENCES prisons(id),
    faction_id INTEGER REFERENCES factions(id),
    
    influence_level INTEGER DEFAULT 3, -- 1=faible, 5=dominante
    local_adaptations JSONB, -- Spécificités locales de la faction
    
    UNIQUE(prison_id, faction_id)
);

-- Table des Personnages
CREATE TABLE characters (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100), -- visionary, guardian, prisoner, entity
    
    current_prison_id INTEGER REFERENCES prisons(id),
    origin_prison_id INTEGER REFERENCES prisons(id),
    faction_id INTEGER REFERENCES factions(id),
    
    -- Caractéristiques
    is_visionary BOOLEAN DEFAULT FALSE,
    visionary_percentage DECIMAL(4,2), -- Si visionnaire, force (0.01 à 2.00)
    abilities JSONB, -- Capacités spéciales
    limitations JSONB, -- Limites et coûts
    
    -- Statut
    awareness_level INTEGER DEFAULT 1, -- 1=ignorant total, 5=pleine conscience
    social_status VARCHAR(100),
    resources JSONB,
    
    backstory TEXT,
    current_goals JSONB,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des Artefacts
CREATE TABLE artifacts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(100), -- anchor, key, weapon, tool, currency
    
    prison_id INTEGER REFERENCES prisons(id), -- Prison d'origine/actuelle
    current_holder_id INTEGER REFERENCES characters(id),
    
    -- Propriétés
    powers JSONB, -- Pouvoirs de l'artefact
    costs JSONB, -- Coûts d'utilisation
    limitations JSONB, -- Restrictions d'usage
    
    -- Lore
    origin_story TEXT,
    significance TEXT, -- Importance dans l'univers
    
    is_central BOOLEAN DEFAULT FALSE, -- Artefact central d'une prison
    is_unique BOOLEAN DEFAULT TRUE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des Événements (Timeline de l'univers)
CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    event_type VARCHAR(100), -- creation, escape, war, revelation, cataclysm
    
    prison_id INTEGER REFERENCES prisons(id),
    
    -- Timing
    chronology_order INTEGER, -- Ordre chronologique relatif
    duration_description VARCHAR(255), -- "3 jours", "une éternité", etc.
    
    -- Participants
    primary_characters JSONB, -- Array d'IDs de personnages
    involved_factions JSONB, -- Array d'IDs de factions
    
    description TEXT,
    consequences JSONB, -- Conséquences de l'événement
    
    is_historical BOOLEAN DEFAULT TRUE, -- Passé vs futur/prophétie
    is_canonical BOOLEAN DEFAULT TRUE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table des Règles de Jeu (Mécaniques)
CREATE TABLE game_mechanics (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100), -- resource_conversion, power_usage, escape_sequence
    
    prison_id INTEGER REFERENCES prisons(id), -- NULL si universel
    
    -- Mécaniques
    input_resources JSONB, -- Ressources consommées
    output_results JSONB, -- Résultats produits
    conversion_rates JSONB, -- Taux de conversion
    
    conditions JSONB, -- Conditions d'activation
    cooldown_description VARCHAR(255),
    
    description TEXT,
    examples JSONB, -- Exemples d'utilisation
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tables de liaison pour les relations many-to-many

-- Association personnages-artefacts
CREATE TABLE character_artifacts (
    character_id INTEGER REFERENCES characters(id) ON DELETE CASCADE,
    artifact_id INTEGER REFERENCES artifacts(id) ON DELETE CASCADE,
    discovery_method VARCHAR(50) DEFAULT 'found', -- found, gifted, stolen, inherited
    mastery_level INTEGER DEFAULT 1 CHECK (mastery_level BETWEEN 1 AND 10),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    PRIMARY KEY (character_id, artifact_id)
);

-- Relations entre personnages
CREATE TABLE character_relationships (
    id SERIAL PRIMARY KEY,
    character_id INTEGER REFERENCES characters(id) ON DELETE CASCADE,
    related_character_id INTEGER REFERENCES characters(id) ON DELETE CASCADE,
    relationship_type VARCHAR(50) NOT NULL, -- ally, enemy, mentor, student, family, rival
    strength INTEGER DEFAULT 3 CHECK (strength BETWEEN 1 AND 10), -- Force de la relation
    is_known BOOLEAN DEFAULT TRUE, -- Si la relation est connue publiquement
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT no_self_relationship CHECK (character_id != related_character_id)
);

-- Indexes pour les performances
CREATE INDEX idx_prisons_priority ON prisons(priority_level);
CREATE INDEX idx_prisons_status ON prisons(development_status);
CREATE INDEX idx_nexus_active ON nexus(is_active);
CREATE INDEX idx_characters_visionary ON characters(is_visionary);
CREATE INDEX idx_characters_prison ON characters(current_prison_id);
CREATE INDEX idx_artifacts_prison ON artifacts(prison_id);
CREATE INDEX idx_events_chronology ON events(chronology_order);
CREATE INDEX idx_character_artifacts_character ON character_artifacts(character_id);
CREATE INDEX idx_character_artifacts_artifact ON character_artifacts(artifact_id);
CREATE INDEX idx_character_relationships_character ON character_relationships(character_id);
CREATE INDEX idx_character_relationships_related ON character_relationships(related_character_id);

-- Vues utiles
CREATE VIEW visionaries_by_prison AS
SELECT 
    p.name AS prison_name,
    COUNT(c.id) AS visionary_count,
    ROUND(AVG(c.visionary_percentage), 2) AS avg_power_level
FROM prisons p
LEFT JOIN characters c ON p.id = c.current_prison_id AND c.is_visionary = TRUE
GROUP BY p.id, p.name;

CREATE VIEW faction_influence AS
SELECT 
    p.name AS prison_name,
    f.name AS faction_name,
    f.category,
    pf.influence_level
FROM prison_factions pf
JOIN prisons p ON pf.prison_id = p.id
JOIN factions f ON pf.faction_id = f.id
ORDER BY p.name, pf.influence_level DESC;