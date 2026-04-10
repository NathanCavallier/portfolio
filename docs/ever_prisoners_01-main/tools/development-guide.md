# Ever Prisoners - Outils de Développement

## Scripts de Gestion de Base de Données

### Setup Initial
```bash
# Créer la base de données
createdb ever_prisoners

# Exécuter le schéma
psql ever_prisoners < database/schema.sql

# Insérer les données initiales  
psql ever_prisoners < database/seed_data.sql
```

### Scripts de Développement

```bash
# Installation des dépendances
cd api && npm install
cd ../codex-vault && npm install

# Démarrer l'environnement de développement
npm run dev:all  # Démarre API + Frontend

# Tests
npm run test:all
```

## Configuration Docker (optionnel)

### docker-compose.yml
```yaml
version: '3.8'
services:
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: ever_prisoners
      POSTGRES_USER: dev
      POSTGRES_PASSWORD: devpass
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./database:/docker-entrypoint-initdb.d
  
  redis:
    image: redis:7-alpine  
    ports:
      - "6379:6379"
  
  api:
    build: ./api
    ports:
      - "3001:3001"
    depends_on:
      - db
      - redis
    environment:
      DATABASE_URL: postgresql://dev:devpass@db:5432/ever_prisoners
      REDIS_URL: redis://redis:6379
  
  codex:
    build: ./codex-vault
    ports:
      - "3000:3000"
    depends_on:
      - api

volumes:
  postgres_data:
```

## Validation des Données

### Tests de Cohérence de l'Univers
```sql
-- Vérifier que toutes les prisons ont leurs factions
SELECT p.name, COUNT(pf.faction_id) as faction_count
FROM prisons p
LEFT JOIN prison_factions pf ON p.id = pf.prison_id
GROUP BY p.id, p.name
HAVING COUNT(pf.faction_id) < 2;

-- Vérifier les Nexus bidirectionnels
SELECT DISTINCT n1.from_prison_id, n1.to_prison_id
FROM nexus n1
WHERE n1.is_bidirectional = true
AND NOT EXISTS (
  SELECT 1 FROM nexus n2 
  WHERE n2.from_prison_id = n1.to_prison_id 
  AND n2.to_prison_id = n1.from_prison_id
);

-- Statistiques des Visionnaires par prison
SELECT * FROM visionaries_by_prison;
```

## Métriques de Développement

### Objectifs de Cohérence
- [ ] Toutes les prisons ont minimum 2 factions actives
- [ ] Chaque prison a une méta-énigme d'évasion définie
- [ ] Les conversions de ressources sont équilibrées  
- [ ] Les Nexus respectent la logique physique
- [ ] Les artefacts centraux ont des coûts/limites

### KPIs du Codex
- Nombre de prisons complètement spécifiées
- Pourcentage de Nexus avec description détaillée
- Ratio Visionnaires/Population par prison
- Couverture des mécaniques de jeu

## Checklist de Nouvelle Prison

1. **Loi Directrice** : Une loi physique/métaphysique claire
2. **Ressources** : Minimum 3 dures + 3 molles
3. **Monnaie Locale** : Système d'échange cohérent  
4. **Factions** : Au moins 1 maintien + 1 subversion
5. **Mécaniques** : Pouvoirs contextuels des Visionnaires
6. **Évasion** : Méta-énigme avec coût explicite
7. **Nexus** : Minimum 1 connexion vers autre prison
8. **Tests** : Validation de cohérence avec axiomes universels

## Prochaines Étapes Techniques

1. **Phase 1** : Setup base de données + API basique
2. **Phase 2** : Interface Codex pour visualisation
3. **Phase 3** : Système de validation des règles
4. **Phase 4** : Générateur de contenu assisté par IA
5. **Phase 5** : Export vers formats transmédia