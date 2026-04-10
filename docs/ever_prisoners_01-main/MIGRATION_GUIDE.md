# 🔄 Guide de Migration - Monodépôt vers Écosystème

## 📋 Stratégie de Migration Progressive

### Phase 1 : Développement en Monodépôt (Actuel)
**Avantages actuels :**
- Setup rapide et simple
- Synchronisation automatique entre projets
- Partage facile des assets
- Une seule CI/CD à maintenir

**Structure actuelle :**
```
ever_prisoners_01/
├── codex-vault/              # Hub central ✅
├── api/                      # API partagée ✅
├── game-development/         # Nouveaux projets gaming 🆕
├── comics-production/        # Production BD/Manga 🆕
├── audiovisual/             # Contenu audiovisuel 🆕
└── docs/                    # Documentation globale ✅
```

### Phase 2 : Préparation à l'Extraction

#### Critères de Maturité pour Extraction
Un projet est prêt pour l'extraction quand :
- [ ] Code base stable avec architecture claire
- [ ] Équipe dédiée assignée au projet
- [ ] Processus de build et test établi
- [ ] Documentation complète
- [ ] 10k+ lignes de code ou assets significatifs

#### Préparation Technique
1. **Isolation des dépendances**
   ```bash
   # Identifier les dépendances croisées
   git log --name-only --pretty=format: | sort | uniq -c | sort -rg
   ```

2. **Configuration CI/CD indépendante**
   - Build scripts séparés par projet
   - Tests unitaires isolés
   - Déploiements indépendants

3. **Documentation API contracts**
   - Interfaces bien définies entre projets
   - Versioning des APIs
   - Backward compatibility

### Phase 3 : Extraction Selective

#### Ordre de Migration Recommandé

1. **🎮 ever-prisoners-pc-game** (Premier candidat)
   - **Raison** : Code source complexe, équipe game dev dédiée
   - **Avantages** : Build indépendant, assets lourds isolés
   - **Timeline** : Q2 2026

2. **📖 ever-prisoners-comics** (Deuxième)
   - **Raison** : Assets créatifs volumineux, équipe artistique
   - **Avantages** : Git LFS optimisé, workflow créatif séparé
   - **Timeline** : Q3 2026

3. **🎬 ever-prisoners-audiovisual** (Troisième)
   - **Raison** : Fichiers vidéo/audio très volumineux
   - **Avantages** : Storage spécialisé, pipeline de rendu
   - **Timeline** : Q4 2026

4. **🌐 ever-prisoners-webapp** (Dernier)
   - **Raison** : Plus simple, reste connecté à l'API
   - **Avantages** : Déploiement web indépendant
   - **Timeline** : Q1 2027

## 🛠️ Processus d'Extraction

### Étape 1 : Préparation du Nouveau Dépôt
```bash
# Créer le nouveau dépôt sur GitHub
gh repo create ever-prisoners/ever-prisoners-pc-game --private

# Préparer l'extraction avec git subtree
git subtree push --prefix=game-development/pc-game origin pc-game-branch
```

### Étape 2 : Configuration du Nouveau Projet
```bash
# Dans le nouveau dépôt
cd ../ever-prisoners-pc-game
git init
git remote add origin https://github.com/ever-prisoners/ever-prisoners-pc-game
git pull origin main

# Configurer CI/CD
cp ../ever_prisoners_01/.github/workflows/game-build.yml .github/workflows/
```

### Étape 3 : Mise à jour des Références
```bash
# Dans le monodépôt principal
git rm -r game-development/pc-game
echo "Moved to: https://github.com/ever-prisoners/ever-prisoners-pc-game" > game-development/PC-GAME-MOVED.md
```

### Étape 4 : Configuration des Submodules (Optionnel)
```bash
# Si on veut garder les références
git submodule add https://github.com/ever-prisoners/ever-prisoners-pc-game game-development/pc-game
```

## 🔗 Maintien de l'Intégration

### API Contracts Stables
```typescript
// api/graphql/contracts/
export interface PrisonData {
  id: string
  name: MultilingualContent
  structure: NarrativeChapter[]
  // Version de l'interface pour compatibility
  apiVersion: "1.0"
}
```

### Automated Sync Workflows
```yaml
# .github/workflows/sync-projects.yml
name: Sync Project Data
on:
  push:
    paths: ['database/**', 'api/**']
jobs:
  update-game:
    runs-on: ubuntu-latest
    steps:
      - name: Trigger Game Build
        uses: repository-dispatch@v1
        with:
          token: ${{ secrets.PAT_TOKEN }}
          repository: ever-prisoners/ever-prisoners-pc-game
          event-type: data-update
```

### Shared Assets Management
```bash
# Utiliser Git LFS pour les gros assets partagés
git lfs track "*.png" "*.jpg" "*.fbx" "*.wav" "*.mp4"

# Ou utiliser un CDN pour les assets partagés
# https://assets.ever-prisoners.com/characters/
# https://assets.ever-prisoners.com/environments/
```

## 📊 Monitoring Post-Migration

### Métriques à Suivre
- **Build Times** : Comparaison avant/après migration
- **Deploy Frequency** : Indépendance des releases
- **Bug Resolution** : Impact sur la productivité
- **Team Satisfaction** : Feedback des développeurs

### Outils de Monitoring
```yaml
# monitoring/project-health.yml
repositories:
  - name: ever-prisoners-pc-game
    metrics: [build_time, test_coverage, deploy_frequency]
  - name: ever-prisoners-comics
    metrics: [asset_size, commit_frequency, review_time]
```

## 🎯 Bénéfices Attendus Post-Migration

### ✅ Technique
- **Builds plus rapides** : Isolation du code
- **CI/CD optimisé** : Pipelines spécialisés
- **Sécurité granulaire** : Accès par équipe
- **Storage optimisé** : Git LFS par type d'asset

### ✅ Organisationnel
- **Équipes autonomes** : Responsabilités claires
- **Release indépendante** : Rythme adapté par projet
- **Onboarding ciblé** : Formation par domaine
- **Scaling horizontal** : Nouvelles équipes facilitées

### ✅ Maintenance
- **Backup sélectif** : Sauvegarde adaptée au contenu
- **Permissions fine-grained** : Sécurité renforcée
- **Dependencies management** : Gestion ciblée
- **Code ownership** : Responsabilité claire

## 🚨 Risques et Mitigations

### Risque : Perte de Synchronisation
**Mitigation** : APIs contracts + automated testing

### Risque : Duplication de Code
**Mitigation** : Packages partagés + documentation

### Risque : Complexité Opérationnelle
**Mitigation** : Migration progressive + tooling adapté

### Risque : Fragmentation Équipe
**Mitigation** : Communication renforcée + crosstraining

Cette approche permet une **évolution contrôlée** du monodépôt vers un écosystème mature, tout en préservant les avantages de l'intégration pendant la phase de développement initial.