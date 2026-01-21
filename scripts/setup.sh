#!/bin/bash

# InsureWise CMS - Complete Setup Script
# This script automates Phase 1 infrastructure setup

set -e

echo "=================================================="
echo "  InsureWise CMS - Phase 1 Setup"
echo "=================================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

# Check Node.js
echo "Checking prerequisites..."
if ! command -v node &> /dev/null; then
    print_error "Node.js not found. Please install Node.js 18+"
    exit 1
fi
print_success "Node.js $(node -v) found"

# Check npm/pnpm
if command -v pnpm &> /dev/null; then
    PACKAGE_MANAGER="pnpm"
    print_success "pnpm $(pnpm -v) found"
else
    PACKAGE_MANAGER="npm"
    print_success "npm $(npm -v) found"
fi

# Check PostgreSQL
echo ""
echo "Checking PostgreSQL..."
if ! command -v psql &> /dev/null; then
    print_warning "PostgreSQL client not found"
    print_warning "Install PostgreSQL and try again"
else
    print_success "PostgreSQL client found"
fi

# Check Redis
echo ""
echo "Checking Redis..."
if ! command -v redis-cli &> /dev/null; then
    print_warning "Redis CLI not found"
    print_warning "Install Redis for local development"
else
    print_success "Redis found"
fi

# Install dependencies
echo ""
echo "Installing dependencies..."
$PACKAGE_MANAGER install
print_success "Dependencies installed"

# Copy environment file
echo ""
echo "Setting up environment..."
if [ ! -f .env.local ]; then
    cp .env.example .env.local
    print_success "Created .env.local (please edit with your settings)"
else
    print_warning ".env.local already exists"
fi

# Build Strapi
echo ""
echo "Building Strapi..."
$PACKAGE_MANAGER run build
print_success "Strapi built successfully"

# Summary
echo ""
echo "=================================================="
echo "✅ Phase 1 Setup Complete!"
echo "=================================================="
echo ""
echo "Next steps:"
echo "1. Edit .env.local with your settings"
echo "2. Set up PostgreSQL database:"
echo "   ./scripts/setup-postgres.sh"
echo "3. Start development server:"
echo "   $PACKAGE_MANAGER run develop"
echo ""
echo "Documentation:"
echo "  See PHASE_1_DEPLOYMENT_GUIDE.md for detailed instructions"
echo ""
