#!/bin/bash

# PostgreSQL Database Setup Script for InsureWise CMS
# This script creates the database and user for Strapi CMS

set -e

DB_NAME="insurewise_cms"
DB_USER="insurewise_user"
DB_PASSWORD="${DATABASE_PASSWORD:-insurewise_secure_password}"
DB_HOST="${DATABASE_HOST:-localhost}"
DB_PORT="${DATABASE_PORT:-5432}"

echo "======================================"
echo "InsureWise CMS - PostgreSQL Setup"
echo "======================================"

# Check if PostgreSQL is running
if ! command -v psql &> /dev/null; then
    echo "ERROR: PostgreSQL client tools not found. Please install PostgreSQL."
    exit 1
fi

echo ""
echo "Step 1: Creating database user '$DB_USER'..."
psql -h "$DB_HOST" -p "$DB_PORT" -U postgres -c "CREATE USER $DB_USER WITH PASSWORD '$DB_PASSWORD';" || echo "User may already exist"

echo "Step 2: Creating database '$DB_NAME'..."
psql -h "$DB_HOST" -p "$DB_PORT" -U postgres -c "CREATE DATABASE $DB_NAME OWNER $DB_USER;" || echo "Database may already exist"

echo "Step 3: Granting privileges..."
psql -h "$DB_HOST" -p "$DB_PORT" -U postgres -d "$DB_NAME" -c "GRANT ALL PRIVILEGES ON DATABASE $DB_NAME TO $DB_USER;"
psql -h "$DB_HOST" -p "$DB_PORT" -U postgres -d "$DB_NAME" -c "GRANT ALL PRIVILEGES ON SCHEMA public TO $DB_USER;"

echo "Step 4: Enabling necessary extensions..."
psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -c "CREATE EXTENSION IF NOT EXISTS uuid-ossp;"
psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -c "CREATE EXTENSION IF NOT EXISTS citext;"

echo ""
echo "======================================"
echo "✅ PostgreSQL Setup Complete!"
echo "======================================"
echo ""
echo "Connection Details:"
echo "  Host: $DB_HOST"
echo "  Port: $DB_PORT"
echo "  Database: $DB_NAME"
echo "  User: $DB_USER"
echo "  Password: (set in .env file)"
echo ""
echo "Update your .env file with:"
echo "  DATABASE_HOST=$DB_HOST"
echo "  DATABASE_PORT=$DB_PORT"
echo "  DATABASE_NAME=$DB_NAME"
echo "  DATABASE_USERNAME=$DB_USER"
echo "  DATABASE_PASSWORD=$DB_PASSWORD"
echo ""
