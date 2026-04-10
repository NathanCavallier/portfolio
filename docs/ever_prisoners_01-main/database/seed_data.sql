-- Données initiales Ever Prisoners
-- Prisons prioritaires : Primordiale, Originelle, Temps

-- Insertion des 3 prisons prioritaires
INSERT INTO prisons (name, codename, core_law, derived_rules, hard_resources, soft_resources, local_currencies, geography, climate, population_estimate, priority_level, development_status) VALUES

-- Prison Primordiale
('Prison Primordiale', 'primordial', 
 'Harmonie conditionnelle : l''ignorance maintient l''Eden', 
 '["Connaître la Vérité fissure le décor", "L''Arbre Primordial révèle tout", "Questions interdites génèrent des anomalies", "Curiosité excessive = bannissement automatique"]'::jsonb,
 '["Fruits de l''Arbre", "Eau pure", "Lumière dorée", "Terre fertile"]'::jsonb,
 '["Innocence", "Oubli volontaire", "Émerveillement", "Confiance aveugle"]'::jsonb,
 '{"innocence_points": "Monnaie de base", "forbidden_knowledge": "Contre-monnaie dangereuse", "conversion": "1 question = -10 innocence"}'::jsonb,
 'Jardin aux proportions parfaites, sentiers qui mènent toujours vers la beauté, centre dominé par l''Arbre Primordial aux fruits d''or',
 'Éternel printemps, température idéale, brise parfumée',
 50000, 1, 'development'),

-- Prison Originelle  
('Prison Originelle', 'original',
 'Paradoxe de sortie : plus on cherche la sortie, plus on s''y enferme',
 '["Portes-solutions sont des murs", "Désir d''évasion renforce les chaînes", "Seule la renonciation instrumentée libère", "Identité = monnaie d''échange"]'::jsonb,
 '["Brume dense", "Échos de mémoire", "Fragments de réalité", "Miroirs déformants"]'::jsonb,
 '["Identité personnelle", "Souvenirs", "Espoir", "Désespoir"]'::jsonb,
 '{"identity_fragments": "Pièces de soi échangeables", "memory_echoes": "Souvenirs monétisés", "conversion": "1 souvenir = 1h de lucidité"}'::jsonb,
 'Labyrinth infini de couloirs, portes partout menant nulle part, architecture qui change selon les pensées du visiteur',
 'Brumeux, oppressant, lumière changeante selon l''état mental',
 25000, 1, 'development'),

-- Prison du Temps
('Prison du Temps', 'time',
 'Viscosité et granularité variables du temps selon la manipulation',
 '["Boucles doivent être auto-cohérentes", "Dette temporelle payée en entropie", "Ancrages stabilisent les timelines", "Manipulation = vieillissement"]'::jsonb,
 '["Sable temporel", "Cristaux d''heure", "Métal vieilli", "Poussière d''éternité"]'::jsonb,
 '["Minutes stockées", "Souvenirs temporels", "Paradoxes résolus", "Âge sacrifié"]'::jsonb,
 '{"temporal_minutes": "Minutes stockées dans cristaux", "time_debt": "Dette à rembourser", "conversion": "1 paradoxe = 10 ans vieillis"}'::jsonb,
 'Cité aux horloges géantes, quartiers en boucles temporelles, la Grande Clepsydre au centre draine tout',
 'Saisons désynchronisées, pluie de sablier, éclipses temporelles',
 75000, 1, 'development');

-- Insertion des factions principales
INSERT INTO factions (name, category, goals, methods, resources, alignment, power_level, description) VALUES

-- Factions de Maintien
('Gardiens du Voile', 'maintenance',
 '["Maintenir les illusions", "Préserver l''ignorance collective", "Empêcher les révélations"]'::jsonb,
 '["Propagande subtile", "Effacement de mémoire", "Diversion par le divertissement"]'::jsonb,
 '["Médias", "Institutions éducatives", "Artefacts d''oubli"]'::jsonb,
 'lawful', 4, 'Gardiens invisibles maintenant les illusions qui font paraître normale la prison'),

('Maîtres Geôliers', 'maintenance', 
 '["Ordre et discipline", "Application des lois locales", "Répression de la dissidence"]'::jsonb,
 '["Force directe", "Sanctions exemplaires", "Surveillance constante"]'::jsonb,
 '["Forces armées", "Prisons secondaires", "Réseaux d''informateurs"]'::jsonb,
 'lawful', 5, 'Bras armé visible du système carcéral'),

-- Factions de Subversion  
('Brise-Chaînes', 'subversion',
 '["Libération des prisonniers", "Révélation de la vérité", "Destruction des illusions"]'::jsonb,
 '["Réseau clandestin", "Éveil progressif", "Sabotage discret"]'::jsonb,
 '["Caches secrètes", "Savoirs interdits", "Alliés visionnaires"]'::jsonb,
 'chaotic', 3, 'Résistants organisant l''évasion et répandant la vérité'),

('Porteurs de Vérité', 'subversion',
 '["Éveil de la conscience", "Conservation des savoirs", "Formation de visionnaires"]'::jsonb,
 '["Enseignement secret", "Archives cachées", "Initiation progressive"]'::jsonb,
 '["Bibliothèques interdites", "Artefacts de révélation", "Témoignages d''évadés"]'::jsonb,
 'good', 3, 'Gardiens des connaissances interdites et éveilleurs de conscience'),

-- Factions d'Exploitation
('Dévoreurs d''Âmes', 'exploitation',
 '["Récolte d''énergie vitale", "Prolongation de l''existence", "Accumulation de pouvoir"]'::jsonb,
 '["Parasitage énergétique", "Contrats piégés", "Manipulation émotionnelle"]'::jsonb,
 '["Âmes captives", "Énergie condensée", "Artefacts vampiriques"]'::jsonb,
 'evil', 4, 'Entités se nourrissant de l''essence vitale des prisonniers'),

-- Factions de Métastabilité
('Marionnettistes Célestes', 'metastability',
 '["Tests cosmiques", "Équilibre des forces", "Évolution contrôlée"]'::jsonb,
 '["Épreuves orchestrées", "Manipulation indirecte", "Observation distante"]'::jsonb,
 '["Vision omnisciente", "Influence subtile", "Agents inconscients"]'::jsonb,
 'neutral', 5, 'Entités supérieures orchestrant l''évolution du système carcéral'),

('Gardiens du Nexus', 'metastability',
 '["Stabilité des passages", "Neutralité inter-prisons", "Préservation du réseau"]'::jsonb,
 '["Maintenance technique", "Médiation", "Protection des connexions"]'::jsonb,
 '["Contrôle des portails", "Énergie de transport", "Information sur le réseau"]'::jsonb,
 'neutral', 4, 'Mainteneurs neutres du réseau de connexions entre prisons');

-- Liaison des factions aux prisons
INSERT INTO prison_factions (prison_id, faction_id, influence_level, local_adaptations) VALUES

-- Prison Primordiale
(1, 1, 5, '{"methods": ["Préservation de l''innocence", "Censure des questions"], "local_name": "Gardiens de l''Éden"}'::jsonb),
(1, 4, 2, '{"methods": ["Chuchotements de l''Arbre", "Révélation progressive"], "risks": "Bannissement immédiat"}'::jsonb),
(1, 6, 1, '{"role": "Tests de curiosité", "frequency": "rare"}'::jsonb),

-- Prison Originelle  
(2, 2, 4, '{"methods": ["Multiplication des fausses sorties", "Épuisement par l''espoir"], "local_name": "Maîtres du Labyrinthe"}'::jsonb),
(2, 3, 3, '{"methods": ["Cartes secrètes", "Technique de renonciation"], "challenge": "Paradoxe de l''aide"}'::jsonb),
(2, 5, 4, '{"methods": ["Récolte du désespoir", "Commerce d''identité"], "currency": "Fragments d''âme"}'::jsonb),

-- Prison du Temps
(3, 1, 3, '{"methods": ["Normalisation des boucles", "Histoire officielle"], "local_name": "Gardiens de la Chronologie"}'::jsonb),
(3, 2, 5, '{"methods": ["Confiscation temporelle", "Prisons à vitesse variable"], "tools": "Clepsydres de châtiment"}'::jsonb),
(3, 3, 2, '{"methods": ["Libération par synchronisation", "Stabilisation collective"], "risk": "Dette temporelle énorme"}'::jsonb),
(3, 7, 2, '{"role": "Maintenance des ancrages", "neutrality": "Absolue"}'::jsonb);

-- Insertion des Nexus entre les 3 prisons prioritaires
INSERT INTO nexus (from_prison_id, to_prison_id, nexus_type, access_requirements, passage_cost, description, is_bidirectional) VALUES

-- Primordiale → Originelle (Bannissement automatique)
(1, 2, 'portal', 
 '{"trigger": "Connaissance de la vérité", "automatic": true}'::jsonb,
 '{"innocence": "Totale", "return": "Impossible"}'::jsonb,
 'Porte de bannissement qui s''ouvre automatiquement lors de l''éveil. Passage à sens unique.',
 false),

-- Originelle ↔ Temps (Labyrinthe temporel)
(2, 3, 'temporal_rift',
 '{"method": "Renonciation au temps linéaire", "state": "Acceptation du paradoxe"}'::jsonb,
 '{"memories": "Souvenirs d''avant l''emprisonnement", "identity": "Partie de son nom"}'::jsonb,
 'Faille temporelle accessible par renonciation à la logique causale',
 true),

-- Temps → Primordiale (Boucle de retour, très rare)
(3, 1, 'temporal_loop',
 '{"condition": "Paradoxe parfaitement résolu", "sacrifice": "Toute sa dette temporelle"}'::jsonb,
 '{"time_debt": "Complète", "memories": "Toutes les manipulations", "aging": "Retour à l''âge d''innocence"}'::jsonb,
 'Boucle temporelle de rédemption, efface toute trace de manipulation du temps',
 false);

-- Insertion d'artefacts centraux
INSERT INTO artifacts (name, type, prison_id, powers, costs, limitations, origin_story, significance, is_central, is_unique) VALUES

-- Arbre Primordial
('Arbre Primordial', 'anchor', 1,
 '{"revelation": "Révèle toute vérité demandée", "judgment": "Évalue l''innocence", "gateway": "Ouvre la porte vers l''Originelle"}'::jsonb,
 '{"question": "Perte d''innocence", "truth": "Bannissement automatique"}'::jsonb,
 '{"location": "Centre du jardin", "guardian": "Aucun - se protège seul", "approach": "Libre mais dangereux"}'::jsonb,
 'Premier être vivant créé dans cette prison, témoin de toutes les vérités',
 'Artefact de révélation ultime, test final de l''innocence',
 true, true),

-- Clepsydre du Néant
('Clepsydre du Néant', 'anchor', 3,
 '{"time_drain": "Absorbe le temps ambiant", "stabilization": "Ancre la réalité temporelle", "debt_calculation": "Calcule toute dette temporelle"}'::jsonb,
 '{"maintenance": "Sable temporel constant", "activation": "Années de vie"}'::jsonb,
 '{"location": "Centre de la Cité du Temps", "guardian": "Gardien Suprême du Temps", "approach": "Strictement réglementé"}'::jsonb,
 'Créée pour contenir l''effondrement temporel lors de la première manipulation majeure',
 'Régulateur central de toute la prison, sans elle le temps s''effondre',
 true, true),

-- Miroir de l'Identité (Originelle)
('Miroir de l''Identité', 'tool', 2,
 '{"reflection": "Montre qui on était avant", "fragmentation": "Divise l''identité en parties échangeables", "reconstruction": "Peut reformer une identité complète"}'::jsonb,
 '{"use": "Fragment d''identité", "major_use": "Souvenir précieux"}'::jsonb,
 '{"holder": "Change constamment", "location": "Labyrinth mobile", "access": "Par le désespoir ou la renonciation"}'::jsonb,
 'Dernier vestige de la réalité d''origine, montre ce qu''on a perdu',
 'Seul moyen de comprendre ce qu''on a sacrifié pour entrer ici',
 true, true);