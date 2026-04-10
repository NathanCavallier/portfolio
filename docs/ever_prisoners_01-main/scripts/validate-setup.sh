#!/bin/bash

# 🧪 Script de Test - Ever Prisoners Setup Validation
# Valide que tous les composants du projet sont correctement configurés

# Don't exit on first error - we want to run all tests
set +e

# Configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Counters
TESTS_PASSED=0
TESTS_FAILED=0
TESTS_TOTAL=0

# Logging functions
log_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

log_success() {
    echo -e "${GREEN}✅ $1${NC}"
    ((TESTS_PASSED++))
}

log_error() {
    echo -e "${RED}❌ $1${NC}"
    ((TESTS_FAILED++))
}

log_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

# Test function wrapper
run_test() {
    local test_name="$1"
    local test_function="$2"
    
    ((TESTS_TOTAL++))
    echo
    log_info "Test: $test_name"
    
    if $test_function; then
        log_success "$test_name"
    else
        log_error "$test_name"
    fi
}

# Test: Project structure
test_project_structure() {
    local required_dirs=(
        "codex-vault"
        "api"
        "database"
        "docs"
        "game-development"
        "comics-production"
        "audiovisual"
        "web-projects"
        "scripts"
    )
    
    for dir in "${required_dirs[@]}"; do
        if [[ ! -d "$PROJECT_ROOT/$dir" ]]; then
            echo "  Missing directory: $dir"
            return 1
        fi
    done
    
    echo "  All required directories present"
    return 0
}

# Test: Essential files
test_essential_files() {
    local required_files=(
        "package.json"
        "README.md"
        "PROJECT_ORGANIZATION.md"
        "MIGRATION_GUIDE.md"
        "scripts/migrate-project.sh"
    )
    
    for file in "${required_files[@]}"; do
        if [[ ! -f "$PROJECT_ROOT/$file" ]]; then
            echo "  Missing file: $file"
            return 1
        fi
    done
    
    echo "  All essential files present"
    return 0
}

# Test: Codex Vault Next.js setup
test_codex_vault_setup() {
    cd "$PROJECT_ROOT/codex-vault"
    
    # Check package.json
    if [[ ! -f "package.json" ]]; then
        echo "  Missing package.json in codex-vault"
        return 1
    fi
    
    # Check Next.js config
    if [[ ! -f "next.config.ts" ]]; then
        echo "  Missing next.config.ts"
        return 1
    fi
    
    # Check if dependencies are installed
    if [[ ! -d "node_modules" ]]; then
        echo "  Node modules not installed"
        return 1
    fi
    
    # Check TypeScript config
    if [[ ! -f "tsconfig.json" ]]; then
        echo "  Missing tsconfig.json"
        return 1
    fi
    
    echo "  Codex Vault setup valid"
    return 0
}

# Test: API structure
test_api_setup() {
    cd "$PROJECT_ROOT/api"
    
    # Check package.json
    if [[ ! -f "package.json" ]]; then
        echo "  Missing package.json in api"
        return 1
    fi
    
    # Check GraphQL schema
    if [[ ! -f "src/graphql/schema.graphql" ]]; then
        echo "  Missing GraphQL schema"
        return 1
    fi
    
    # Check main app file
    if [[ ! -f "src/app.js" ]]; then
        echo "  Missing main app.js"
        return 1
    fi
    
    echo "  API setup valid"
    return 0
}

# Test: Database setup
test_database_setup() {
    local db_files=(
        "schema.sql"
        "seed_data.sql"
        "pillers_and_48_prisons_seed.sql"
        "advanced_mechanics_seed.sql"
    )
    
    for file in "${db_files[@]}"; do
        if [[ ! -f "$PROJECT_ROOT/database/$file" ]]; then
            echo "  Missing database file: $file"
            return 1
        fi
    done
    
    echo "  Database files present"
    return 0
}

# Test: WYSIWYG Editor components
test_wysiwyg_components() {
    local component_files=(
        "src/components/admin/WYSIWYGEditor.tsx"
        "src/components/admin/PrisonCreator.tsx"
        "src/components/admin/FactionCreator.tsx" 
        "src/components/admin/ArtifactCreator.tsx"
    )
    
    cd "$PROJECT_ROOT/codex-vault"
    
    for file in "${component_files[@]}"; do
        if [[ ! -f "$file" ]]; then
            echo "  Missing component: $file"
            return 1
        fi
        
        # Check if WYSIWYG is imported
        if ! grep -q "WYSIWYGEditor" "$file" 2>/dev/null; then
            echo "  Component $file doesn't import WYSIWYGEditor"
            return 1
        fi
    done
    
    echo "  WYSIWYG components properly integrated"
    return 0
}

# Test: Project documentation
test_documentation() {
    local doc_files=(
        "docs/bible-univers.md"
        "docs/CODEX_DEVELOPMENT_GUIDE.md"
        "docs/TECHNICAL_SPECIFICATIONS.md"
        "game-development/README.md"
        "comics-production/README.md"
        "audiovisual/README.md"
        "web-projects/README.md"
    )
    
    for file in "${doc_files[@]}"; do
        if [[ ! -f "$PROJECT_ROOT/$file" ]]; then
            echo "  Missing documentation: $file"
            return 1
        fi
    done
    
    echo "  Documentation files complete"
    return 0
}

# Test: Git setup
test_git_setup() {
    if [[ ! -d "$PROJECT_ROOT/.git" ]]; then
        echo "  Not a git repository"
        return 1
    fi
    
    # Check if there are commits
    if ! git -C "$PROJECT_ROOT" log --oneline -1 &>/dev/null; then
        echo "  No git commits found"
        return 1
    fi
    
    # Check for uncommitted changes
    if ! git -C "$PROJECT_ROOT" diff --quiet HEAD; then
        echo "  Uncommitted changes detected"
        log_warning "  Consider committing your changes"
    fi
    
    echo "  Git repository properly initialized"
    return 0
}

# Test: Node.js dependencies
test_node_dependencies() {
    # Test Codex Vault dependencies - check in both local and root node_modules
    if [[ -d "$PROJECT_ROOT/codex-vault/node_modules/@tiptap" ]] || [[ -d "$PROJECT_ROOT/node_modules/@tiptap" ]]; then
        tiptap_found=true
    else
        echo "  Tiptap dependencies not installed"
        return 1
    fi
    
    # Test API dependencies
    cd "$PROJECT_ROOT/api"
    if [[ -f "package.json" ]] && [[ ! -d "node_modules" ]] && [[ ! -d "$PROJECT_ROOT/node_modules" ]]; then
        echo "  API dependencies not installed"
        return 1
    fi
    
    echo "  Node.js dependencies properly installed"
    return 0
}

# Test: Project configuration files
test_configuration_files() {
    # TypeScript config in codex-vault
    if [[ ! -f "$PROJECT_ROOT/codex-vault/tsconfig.json" ]]; then
        echo "  Missing TypeScript configuration"
        return 1
    fi
    
    # ESLint config
    if [[ ! -f "$PROJECT_ROOT/codex-vault/eslint.config.mjs" ]]; then
        echo "  Missing ESLint configuration"
        return 1
    fi
    
    # PostCSS config
    if [[ ! -f "$PROJECT_ROOT/codex-vault/postcss.config.mjs" ]]; then
        echo "  Missing PostCSS configuration"
        return 1
    fi
    
    echo "  Configuration files present"
    return 0
}

# Test: Migration script
test_migration_script() {
    local script_path="$PROJECT_ROOT/scripts/migrate-project.sh"
    
    if [[ ! -x "$script_path" ]]; then
        echo "  Migration script not executable"
        return 1
    fi
    
    # Test help output
    if ! "$script_path" --help >/dev/null 2>&1; then
        echo "  Migration script --help failed"
        return 1
    fi
    
    # Test basic syntax by checking the script
    if ! bash -n "$script_path"; then
        echo "  Migration script has syntax errors"
        return 1
    fi
    
    echo "  Migration script functional"
    return 0
}

# Performance test: Build times
test_build_performance() {
    cd "$PROJECT_ROOT/codex-vault"
    
    log_info "  Testing build performance (this may take a moment)..."
    
    local start_time=$(date +%s)
    if npm run build &>/dev/null; then
        local end_time=$(date +%s)
        local build_time=$((end_time - start_time))
        
        if [[ $build_time -gt 120 ]]; then
            echo "  Build time too slow: ${build_time}s (>2min)"
            return 1
        fi
        
        echo "  Build successful in ${build_time}s"
        return 0
    else
        echo "  Build failed"
        return 1
    fi
}

# Security test: Check for sensitive files
test_security() {
    local sensitive_patterns=(
        "*.env"
        "*.key"
        "*.pem"
        "*.p12"
        "*secret*"
        "*password*"
    )
    
    for pattern in "${sensitive_patterns[@]}"; do
        if find "$PROJECT_ROOT" -name "$pattern" -type f | grep -q .; then
            echo "  Sensitive files detected matching: $pattern"
            log_warning "  Review and ensure sensitive files are in .gitignore"
        fi
    done
    
    # Check .gitignore exists
    if [[ ! -f "$PROJECT_ROOT/.gitignore" ]]; then
        echo "  No .gitignore file found"
        return 1
    fi
    
    echo "  No critical security issues detected"
    return 0
}

# Integration test: API GraphQL schema validation
test_graphql_schema() {
    cd "$PROJECT_ROOT/api"
    
    local schema_file="src/graphql/schema.graphql"
    if [[ ! -f "$schema_file" ]]; then
        echo "  GraphQL schema file not found"
        return 1
    fi
    
    # Basic schema validation (check for required types)
    local required_types=("Prison" "Character" "Faction" "Artifact")
    for type in "${required_types[@]}"; do
        if ! grep -q "type $type" "$schema_file"; then
            echo "  Missing GraphQL type: $type"
            return 1
        fi
    done
    
    echo "  GraphQL schema validation passed"
    return 0
}

# Main test runner
main() {
    echo "🧪 Ever Prisoners - Setup Validation"
    echo "======================================"
    
    log_info "Testing project at: $PROJECT_ROOT"
    
    # Core structure tests
    run_test "Project Structure" test_project_structure
    run_test "Essential Files" test_essential_files
    run_test "Git Setup" test_git_setup
    
    # Component tests
    run_test "Codex Vault Setup" test_codex_vault_setup
    run_test "API Setup" test_api_setup
    run_test "Database Setup" test_database_setup
    
    # Feature tests
    run_test "WYSIWYG Components" test_wysiwyg_components
    run_test "Documentation" test_documentation
    run_test "Configuration Files" test_configuration_files
    
    # Operational tests
    run_test "Node.js Dependencies" test_node_dependencies
    run_test "Migration Script" test_migration_script
    run_test "GraphQL Schema" test_graphql_schema
    
    # Performance and security
    run_test "Security Check" test_security
    if [[ "${SKIP_BUILD_TEST:-}" != "true" ]]; then
        run_test "Build Performance" test_build_performance
    fi
    
    # Summary
    echo
    echo "======================================"
    echo "📊 Test Results:"
    echo "  Total: $TESTS_TOTAL"
    echo "  Passed: $TESTS_PASSED"
    echo "  Failed: $TESTS_FAILED"
    
    if [[ $TESTS_FAILED -eq 0 ]]; then
        log_success "All tests passed! 🎉"
        log_info "Project is ready for development and migration."
    else
        log_error "Some tests failed."
        log_info "Please address the issues before proceeding with migration."
        exit 1
    fi
}

# Parse arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        --skip-build)
            SKIP_BUILD_TEST=true
            shift
            ;;
        --help)
            echo "Usage: $0 [--skip-build] [--help]"
            echo
            echo "Options:"
            echo "  --skip-build  Skip the build performance test"
            echo "  --help        Show this help message"
            exit 0
            ;;
        *)
            echo "Unknown option: $1"
            exit 1
            ;;
    esac
done

# Run tests
main