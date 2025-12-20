#!/bin/bash

# Health check script for Moviegasm services
# Usage: ./scripts/health-check.sh [environment]

set -e

ENVIRONMENT=${1:-staging}
COMPOSE_FILE="docker-compose.yml"

if [ "$ENVIRONMENT" = "production" ]; then
    COMPOSE_FILE="docker-compose.prod.yml"
fi

echo "🔍 Performing health check for $ENVIRONMENT environment..."

# Check if services are running
echo "📊 Checking service status..."
docker-compose -f $COMPOSE_FILE ps

# Check application health
echo "🌐 Checking application health..."
if curl -f http://localhost:3000/api/health > /dev/null 2>&1; then
    echo "✅ Application is healthy"
else
    echo "❌ Application health check failed"
    exit 1
fi

# Check database connection
echo "🗄️  Checking database connection..."
if docker-compose -f $COMPOSE_FILE exec -T db pg_isready -U postgres > /dev/null 2>&1; then
    echo "✅ Database is healthy"
else
    echo "❌ Database health check failed"
    exit 1
fi

# Check Redis connection
echo "🔴 Checking Redis connection..."
if docker-compose -f $COMPOSE_FILE exec -T redis redis-cli ping > /dev/null 2>&1; then
    echo "✅ Redis is healthy"
else
    echo "❌ Redis health check failed"
    exit 1
fi

echo "✅ All health checks passed!"
