#!/bin/bash

# Database backup script for Moviegasm
# Usage: ./scripts/backup.sh [environment]

set -e

ENVIRONMENT=${1:-staging}
BACKUP_DIR="./backups"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="moviegasm_${ENVIRONMENT}_${DATE}.sql"

echo "💾 Creating database backup for $ENVIRONMENT environment..."

# Create backup directory if it doesn't exist
mkdir -p $BACKUP_DIR

# Load environment variables
if [ -f ".env.$ENVIRONMENT" ]; then
    export $(cat .env.$ENVIRONMENT | grep -v '^#' | xargs)
elif [ -f ".env" ]; then
    export $(cat .env | grep -v '^#' | xargs)
fi

# Create database backup
echo "📦 Creating database backup..."
docker-compose exec -T db pg_dump -U postgres moviegasm_${ENVIRONMENT} > $BACKUP_DIR/$BACKUP_FILE

# Compress backup
echo "🗜️  Compressing backup..."
gzip $BACKUP_DIR/$BACKUP_FILE

echo "✅ Database backup created: $BACKUP_DIR/${BACKUP_FILE}.gz"

# Clean up old backups (keep last 7 days)
echo "🧹 Cleaning up old backups..."
find $BACKUP_DIR -name "moviegasm_${ENVIRONMENT}_*.sql.gz" -mtime +7 -delete

echo "✅ Backup process completed!"
