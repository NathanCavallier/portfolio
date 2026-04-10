#!/bin/bash

# 🔄 Script de Migration - Ever Prisoners Projects
# Usage: ./scripts/migrate-project.sh [project-name] [target-path]

set -e  # Exit on error

# Configuration
MONOREPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
GITHUB_ORG="ever-prisoners"
DEFAULT_BRANCH="main"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Logging functions
log_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

log_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

log_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

log_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Help function
show_help() {
    echo "🔄 Ever Prisoners Migration Tool"
    echo
    echo "Usage: $0 [PROJECT_NAME] [SOURCE_PATH]"
    echo
    echo "Available projects:"
    echo "  pc-game         : game-development/pc-game"
    echo "  mobile-game     : game-development/mobile"  
    echo "  web-game        : game-development/web-game"
    echo "  comics          : comics-production"
    echo "  audiovisual     : audiovisual"
    echo "  public-website  : web-projects/public-website"
    echo "  marketing-site  : web-projects/marketing-site"
    echo
    echo "Examples:"
    echo "  $0 pc-game game-development/pc-game"
    echo "  $0 comics comics-production"
    echo "  $0 public-website web-projects/public-website"
    echo
    echo "Options:"
    echo "  --dry-run       : Show what would be done without executing"
    echo "  --help          : Show this help message"
}

# Check prerequisites
check_prerequisites() {
    log_info "Vérification des prérequis..."
    
    # Check git
    if ! command -v git &> /dev/null; then
        log_error "Git n'est pas installé"
        exit 1
    fi
    
    # Check GitHub CLI
    if ! command -v gh &> /dev/null; then
        log_warning "GitHub CLI n'est pas installé (recommandé)"
        log_info "Installez avec: brew install gh"
    fi
    
    # Check if we're in the right directory
    if [[ ! -f "$MONOREPO_ROOT/package.json" ]]; then
        log_error "Ce script doit être exécuté depuis la racine du monorepo"
        exit 1
    fi
    
    log_success "Prérequis validés"
}

# Validate project exists
validate_project() {
    local project_name=$1
    local source_path=$2
    
    if [[ ! -d "$MONOREPO_ROOT/$source_path" ]]; then
        log_error "Le chemin source '$source_path' n'existe pas"
        exit 1
    fi
    
    # Check if project has content
    local file_count=$(find "$MONOREPO_ROOT/$source_path" -type f | wc -l)
    if [[ $file_count -lt 5 ]]; then
        log_warning "Le projet '$project_name' contient moins de 5 fichiers ($file_count)"
        read -p "Continuer quand même? (y/N): " confirm
        if [[ $confirm != "y" && $confirm != "Y" ]]; then
            log_info "Migration annulée"
            exit 0
        fi
    fi
    
    log_success "Projet validé: $project_name ($file_count fichiers)"
}

# Create GitHub repository
create_github_repo() {
    local project_name=$1
    local repo_name="ever-prisoners-$project_name"
    
    log_info "Création du dépôt GitHub: $repo_name"
    
    if command -v gh &> /dev/null; then
        # Check if repo already exists
        if gh repo view "$GITHUB_ORG/$repo_name" &> /dev/null; then
            log_warning "Le dépôt '$repo_name' existe déjà"
            read -p "Continuer avec le dépôt existant? (y/N): " confirm
            if [[ $confirm != "y" && $confirm != "Y" ]]; then
                log_info "Migration annulée"
                exit 0
            fi
        else
            # Create new repository
            gh repo create "$GITHUB_ORG/$repo_name" \
                --private \
                --description "Ever Prisoners - $project_name" \
                --add-readme
            log_success "Dépôt créé: $repo_name"
        fi
    else
        log_warning "Veuillez créer manuellement le dépôt:"
        log_info "https://github.com/organizations/$GITHUB_ORG/repositories/new"
        log_info "Nom: $repo_name"
        read -p "Appuyez sur Entrée quand c'est fait..."
    fi
}

# Extract project using git subtree
extract_project() {
    local project_name=$1
    local source_path=$2
    local repo_name="ever-prisoners-$project_name"
    
    log_info "Extraction du projet avec git subtree..."
    
    # Create extraction branch
    local branch_name="extract-$project_name-$(date +%Y%m%d)"
    git checkout -b "$branch_name"
    
    # Extract subtree
    git subtree push --prefix="$source_path" origin "$branch_name"
    
    log_success "Extraction terminée sur la branche: $branch_name"
    
    # Return to main branch
    git checkout "$DEFAULT_BRANCH"
}

# Setup new repository
setup_new_repository() {
    local project_name=$1
    local source_path=$2
    local repo_name="ever-prisoners-$project_name"
    local target_dir="../$repo_name"
    
    log_info "Configuration du nouveau dépôt..."
    
    # Clone the new repository
    if [[ -d "$target_dir" ]]; then
        log_warning "Le dossier '$target_dir' existe déjà"
        rm -rf "$target_dir"
    fi
    
    git clone "https://github.com/$GITHUB_ORG/$repo_name.git" "$target_dir"
    
    cd "$target_dir"
    
    # Pull the extracted content
    git remote add monorepo "$MONOREPO_ROOT"
    git fetch monorepo
    
    local branch_name="extract-$project_name-$(date +%Y%m%d)"
    git merge "monorepo/$branch_name" --allow-unrelated-histories
    
    # Setup project structure
    setup_project_files "$project_name"
    
    # Initial commit
    git add .
    git commit -m "🚀 Initial project extraction from monorepo

Project: $project_name
Source: $source_path
Migration date: $(date +%Y-%m-%d)

This project was extracted from the Ever Prisoners monorepo
to enable independent development and deployment."
    
    git push origin "$DEFAULT_BRANCH"
    
    log_success "Nouveau dépôt configuré: $target_dir"
    
    cd "$MONOREPO_ROOT"
}

# Setup project-specific files
setup_project_files() {
    local project_name=$1
    
    # Create .gitignore if not exists
    if [[ ! -f ".gitignore" ]]; then
        create_gitignore "$project_name"
    fi
    
    # Create GitHub workflows
    mkdir -p .github/workflows
    create_github_workflows "$project_name"
    
    # Create project README
    create_project_readme "$project_name"
    
    # Setup package.json if needed
    if [[ "$project_name" == *"game"* ]] || [[ "$project_name" == "web"* ]]; then
        setup_package_json "$project_name"
    fi
}

# Create .gitignore
create_gitignore() {
    local project_name=$1
    
    cat > .gitignore << EOF
# Dependencies
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# Build outputs
dist/
build/
.next/
out/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Project specific
EOF

    case $project_name in
        "pc-game")
            cat >> .gitignore << EOF

# Unity
[Ll]ibrary/
[Tt]emp/
[Oo]bj/
[Bb]uild/
[Bb]uilds/
Assets/AssetStoreTools*
*.unitypackage
*.app
EOF
            ;;
        "comics")
            cat >> .gitignore << EOF

# Creative assets
*.psd
*.ai
*.sketch
*.fig
raw-assets/
work-in-progress/
EOF
            ;;
        "audiovisual")
            cat >> .gitignore << EOF

# Video/Audio
*.mov
*.mp4
*.avi
*.mkv
*.wav
*.mp3
*.aac
raw-footage/
render-cache/
EOF
            ;;
    esac
    
    log_success ".gitignore créé pour $project_name"
}

# Create GitHub workflows
create_github_workflows() {
    local project_name=$1
    
    case $project_name in
        "pc-game")
            create_unity_workflow
            ;;
        "web-game"|"mobile-game")
            create_js_workflow
            ;;
        "public-website"|"marketing-site")
            create_nextjs_workflow
            ;;
        "comics"|"audiovisual")
            create_assets_workflow
            ;;
    esac
}

# Create Unity workflow
create_unity_workflow() {
    cat > .github/workflows/unity-build.yml << 'EOF'
name: Unity Build

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
      with:
        lfs: true
        
    - uses: game-ci/unity-builder@v4
      env:
        UNITY_LICENSE: ${{ secrets.UNITY_LICENSE }}
        UNITY_EMAIL: ${{ secrets.UNITY_EMAIL }}
        UNITY_PASSWORD: ${{ secrets.UNITY_PASSWORD }}
      with:
        targetPlatform: StandaloneWindows64
        
    - uses: actions/upload-artifact@v3
      with:
        name: Build
        path: build
EOF
}

# Create JS workflow
create_js_workflow() {
    cat > .github/workflows/build-test.yml << 'EOF'
name: Build & Test

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
        
    - run: npm ci
    - run: npm run build
    - run: npm test
    
    - name: Upload coverage
      uses: codecov/codecov-action@v3
EOF
}

# Create Next.js workflow
create_nextjs_workflow() {
    cat > .github/workflows/nextjs-deploy.yml << 'EOF'
name: Next.js Build & Deploy

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
    
    - name: Setup Node.js
      uses: actions/setup-node@v4
      with:
        node-version: '18'
        cache: 'npm'
        
    - run: npm ci
    - run: npm run build
    - run: npm run test
    
    - name: Deploy to Vercel
      if: github.ref == 'refs/heads/main'
      uses: amondnet/vercel-action@v25
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.ORG_ID }}
        vercel-project-id: ${{ secrets.PROJECT_ID }}
        vercel-args: '--prod'
EOF
}

# Create assets workflow
create_assets_workflow() {
    cat > .github/workflows/assets-check.yml << 'EOF'
name: Assets Check

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  check:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v4
      with:
        lfs: true
        
    - name: Check file sizes
      run: |
        find . -type f -size +50M -not -path "./.git/*" | while read file; do
          echo "Large file detected: $file"
        done
        
    - name: Validate assets structure
      run: |
        echo "Validating project structure..."
        # Add project-specific validation
EOF
}

# Create project README
create_project_readme() {
    local project_name=$1
    local title=$(echo "$project_name" | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) tolower(substr($i,2))}1')
    
    cat > README.md << EOF
# 🎮 Ever Prisoners - $title

Part of the Ever Prisoners transmedia universe.

## 📖 About

This repository contains the $title component of the Ever Prisoners project, extracted from the main monorepo to enable independent development and deployment.

## 🚀 Quick Start

\`\`\`bash
# Clone the repository
git clone https://github.com/ever-prisoners/ever-prisoners-$project_name.git
cd ever-prisoners-$project_name

# Install dependencies (if applicable)
npm install

# Start development
npm run dev
\`\`\`

## 🔗 Integration

This project integrates with the main Ever Prisoners ecosystem:

- **Codex Vault API**: \`https://api.ever-prisoners.com/graphql\`
- **Assets CDN**: \`https://assets.ever-prisoners.com/\`
- **Main Documentation**: \`https://github.com/ever-prisoners/ever_prisoners_01/docs\`

## 📋 Development

### Prerequisites

- Node.js 18+
- Git LFS (for large assets)

### Project Structure

\`\`\`
.
├── src/              # Source code
├── assets/           # Project assets
├── docs/             # Project documentation
├── tests/            # Test files
└── scripts/          # Build and deployment scripts
\`\`\`

### Scripts

- \`npm run dev\`: Start development server
- \`npm run build\`: Build for production
- \`npm run test\`: Run tests
- \`npm run lint\`: Lint code

## 🔄 Migration Notes

This project was extracted from the monorepo on $(date +%Y-%m-%d).

**Original location**: \`ever_prisoners_01/$project_name\`
**Migration script**: \`scripts/migrate-project.sh\`

## 📚 Documentation

- [Technical Specifications](docs/TECHNICAL_SPECS.md)
- [Development Guide](docs/DEVELOPMENT.md)
- [API Integration](docs/API_INTEGRATION.md)

## 🤝 Contributing

Please refer to the main [Contributing Guide](https://github.com/ever-prisoners/ever_prisoners_01/blob/main/CONTRIBUTING.md).

## 📄 License

This project is part of the Ever Prisoners universe. All rights reserved.
EOF

    log_success "README.md créé pour $project_name"
}

# Setup package.json
setup_package_json() {
    local project_name=$1
    
    if [[ -f "package.json" ]]; then
        log_info "package.json existe déjà, mise à jour..."
        # Update existing package.json
        npm pkg set name="ever-prisoners-$project_name"
        npm pkg set repository.url="https://github.com/ever-prisoners/ever-prisoners-$project_name.git"
    else
        log_info "Création du package.json..."
        
        case $project_name in
            "public-website"|"marketing-site")
                create_nextjs_package_json "$project_name"
                ;;
            *)
                npm init -y
                npm pkg set name="ever-prisoners-$project_name"
                npm pkg set description="Ever Prisoners - $project_name"
                npm pkg set repository.type="git"
                npm pkg set repository.url="https://github.com/ever-prisoners/ever-prisoners-$project_name.git"
                npm pkg set author="Ever Prisoners Team"
                npm pkg set license="UNLICENSED"
                ;;
        esac
    fi
}

# Create Next.js package.json
create_nextjs_package_json() {
    local project_name=$1
    
    cat > package.json << EOF
{
  "name": "ever-prisoners-$project_name",
  "version": "1.0.0",
  "description": "Ever Prisoners - $project_name",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "jest"
  },
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "graphql-request": "^6.1.0",
    "framer-motion": "^11.0.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "typescript": "^5",
    "tailwindcss": "^4",
    "eslint": "^9",
    "eslint-config-next": "^15.0.0",
    "jest": "^29.0.0",
    "@testing-library/react": "^14.0.0"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/ever-prisoners/ever-prisoners-$project_name.git"
  },
  "author": "Ever Prisoners Team",
  "license": "UNLICENSED"
}
EOF
}

# Update monorepo after extraction
update_monorepo() {
    local project_name=$1
    local source_path=$2
    local repo_name="ever-prisoners-$project_name"
    
    log_info "Mise à jour du monorepo..."
    
    # Remove extracted content
    rm -rf "$source_path"
    
    # Create migration notice
    mkdir -p "$(dirname "$source_path")"
    cat > "$source_path.md" << EOF
# 🔄 Project Migrated

This project has been extracted to its own repository for independent development.

**New Repository**: https://github.com/$GITHUB_ORG/$repo_name

**Migration Date**: $(date +%Y-%m-%d)

## Quick Access

\`\`\`bash
# Clone the migrated project
git clone https://github.com/$GITHUB_ORG/$repo_name.git

# Or add as submodule (if needed)
git submodule add https://github.com/$GITHUB_ORG/$repo_name.git $source_path
\`\`\`

## Integration

The project remains integrated with the Ever Prisoners ecosystem through:
- Shared APIs
- Common assets
- Coordinated releases

See [Migration Guide](MIGRATION_GUIDE.md) for technical details.
EOF

    # Update main README
    update_main_readme "$project_name" "$source_path" "$repo_name"
    
    # Commit changes
    git add .
    git commit -m "🔄 Migrate $project_name to independent repository

Project extracted from: $source_path
New repository: https://github.com/$GITHUB_ORG/$repo_name

This migration enables:
- Independent development cycles
- Specialized CI/CD pipelines  
- Team-focused access control
- Optimized build processes

Integration maintained through shared APIs and contracts."
    
    log_success "Monorepo mis à jour"
}

# Update main README
update_main_readme() {
    local project_name=$1
    local source_path=$2
    local repo_name=$3
    
    # Add migration notice to main README
    if [[ -f "README.md" ]]; then
        # Add migrated projects section if not exists
        if ! grep -q "## 🔄 Migrated Projects" README.md; then
            cat >> README.md << EOF

## 🔄 Migrated Projects

The following projects have been extracted to independent repositories:

EOF
        fi
        
        # Add this project to the migrated list
        sed -i.bak "/## 🔄 Migrated Projects/a\\
\\
- **$project_name**: [$repo_name](https://github.com/$GITHUB_ORG/$repo_name) (was: \`$source_path\`)
" README.md
        
        rm README.md.bak 2>/dev/null || true
    fi
}

# Cleanup after migration
cleanup_migration() {
    local project_name=$1
    
    log_info "Nettoyage post-migration..."
    
    # Remove extraction branch
    local branch_name="extract-$project_name-$(date +%Y%m%d)"
    git branch -d "$branch_name" 2>/dev/null || true
    
    # Clean git remotes in new repo
    cd "../ever-prisoners-$project_name" 2>/dev/null && {
        git remote remove monorepo 2>/dev/null || true
        cd "$MONOREPO_ROOT"
    }
    
    log_success "Nettoyage terminé"
}

# Main migration function
migrate_project() {
    local project_name=$1
    local source_path=$2
    
    log_info "🚀 Démarrage de la migration: $project_name"
    log_info "Source: $source_path"
    
    check_prerequisites
    validate_project "$project_name" "$source_path"
    
    if [[ "$DRY_RUN" == "true" ]]; then
        log_info "🔍 DRY RUN - Actions qui seraient exécutées:"
        echo "  1. Créer le dépôt: ever-prisoners-$project_name"
        echo "  2. Extraire: $source_path"
        echo "  3. Configurer le nouveau projet"
        echo "  4. Mettre à jour le monorepo"
        echo "  5. Nettoyer les fichiers temporaires"
        return 0
    fi
    
    create_github_repo "$project_name"
    extract_project "$project_name" "$source_path" 
    setup_new_repository "$project_name" "$source_path"
    update_monorepo "$project_name" "$source_path"
    cleanup_migration "$project_name"
    
    log_success "✨ Migration terminée avec succès!"
    log_info "Nouveau dépôt: https://github.com/$GITHUB_ORG/ever-prisoners-$project_name"
}

# Parse arguments
DRY_RUN=false

while [[ $# -gt 0 ]]; do
    case $1 in
        --dry-run)
            DRY_RUN=true
            shift
            ;;
        --help)
            show_help
            exit 0
            ;;
        -*)
            log_error "Option inconnue: $1"
            show_help
            exit 1
            ;;
        *)
            break
            ;;
    esac
done

# Validate arguments
if [[ $# -lt 2 ]]; then
    log_error "Arguments manquants"
    show_help
    exit 1
fi

PROJECT_NAME=$1
SOURCE_PATH=$2

# Run migration
migrate_project "$PROJECT_NAME" "$SOURCE_PATH"