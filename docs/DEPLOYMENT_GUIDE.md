# Deployment Guide

This guide provides step-by-step instructions for deploying Moviegasm using the CI/CD pipeline.

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose installed
- Git repository access
- Environment variables configured

### 1. Environment Setup

```bash
# Copy environment template
cp env.example .env

# Edit environment variables
nano .env
```

### 2. Local Development

```bash
# Start development environment
docker-compose up -d

# Run database migrations
docker-compose exec app npx prisma migrate dev

# Access application
open http://localhost:3000
```

### 3. Production Deployment

```bash
# Deploy to production
./scripts/deploy.sh production

# Verify deployment
./scripts/health-check.sh production
```

## 🔧 Configuration

### Environment Variables

#### Development (.env)
```bash
NODE_ENV=development
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/moviegasm_dev
NEXTAUTH_SECRET=your-development-secret
NEXTAUTH_URL=http://localhost:3000
TMDB_API_KEY=your-tmdb-api-key
```

#### Production (.env.production)
```bash
NODE_ENV=production
DATABASE_URL=postgresql://user:password@host:port/database
NEXTAUTH_SECRET=your-production-secret
NEXTAUTH_URL=https://yourdomain.com
TMDB_API_KEY=your-tmdb-api-key
```

### GitHub Secrets

Configure these in your repository settings:

1. Go to **Settings** → **Secrets and variables** → **Actions**
2. Add the following secrets:

```bash
# Database
DATABASE_URL=postgresql://user:password@host:port/database

# Authentication
NEXTAUTH_SECRET=your-production-secret
NEXTAUTH_URL=https://yourdomain.com

# External APIs
TMDB_API_KEY=your-tmdb-api-key

# Redis
REDIS_URL=redis://host:port

# Production Database
POSTGRES_USER=your-db-user
POSTGRES_PASSWORD=your-db-password
POSTGRES_DB=your-db-name
```

## 🐳 Docker Commands

### Development
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f app

# Execute commands in container
docker-compose exec app npm run build
docker-compose exec app npx prisma migrate dev

# Stop services
docker-compose down
```

### Production
```bash
# Start production environment
docker-compose -f docker-compose.prod.yml up -d

# View production logs
docker-compose -f docker-compose.prod.yml logs -f

# Stop production services
docker-compose -f docker-compose.prod.yml down
```

## 🔄 Database Management

### Migrations
```bash
# Development
docker-compose exec app npx prisma migrate dev

# Production
docker-compose exec app npx prisma migrate deploy

# Reset database
docker-compose exec app npx prisma migrate reset
```

### Backups
```bash
# Create backup
./scripts/backup.sh production

# Restore from backup
docker-compose exec -T db psql -U postgres -d moviegasm_prod < backup.sql
```

## 🔍 Monitoring

### Health Checks
```bash
# Check all services
./scripts/health-check.sh

# Check specific service
docker-compose exec app curl http://localhost:3000/api/health
```

### Logs
```bash
# Application logs
docker-compose logs -f app

# Database logs
docker-compose logs -f db

# All services
docker-compose logs -f
```

### Resource Usage
```bash
# Container stats
docker stats

# Disk usage
docker system df
```

## 🚨 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Check what's using the port
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use different port
PORT=3001 docker-compose up
```

#### Database Connection Issues
```bash
# Check database status
docker-compose exec db pg_isready -U postgres

# Check database logs
docker-compose logs db

# Restart database
docker-compose restart db
```

#### Build Failures
```bash
# Clear Docker cache
docker system prune -a

# Rebuild without cache
docker-compose build --no-cache

# Check build logs
docker-compose build --progress=plain
```

### Performance Issues

#### High Memory Usage
```bash
# Check memory usage
docker stats

# Limit container memory
# Add to docker-compose.yml:
# deploy:
#   resources:
#     limits:
#       memory: 512M
```

#### Slow Database Queries
```bash
# Check database performance
docker-compose exec db psql -U postgres -d moviegasm_dev -c "SELECT * FROM pg_stat_activity;"

# Analyze slow queries
docker-compose exec db psql -U postgres -d moviegasm_dev -c "SELECT query, mean_time FROM pg_stat_statements ORDER BY mean_time DESC LIMIT 10;"
```

## 🔒 Security

### SSL Configuration
1. Obtain SSL certificates
2. Place certificates in `./ssl/` directory
3. Update `nginx.prod.conf` with certificate paths

### Firewall Rules
```bash
# Allow only necessary ports
ufw allow 80
ufw allow 443
ufw allow 22  # SSH
ufw deny 3000  # Block direct access to app
```

### Database Security
```bash
# Change default passwords
docker-compose exec db psql -U postgres -c "ALTER USER postgres PASSWORD 'new-secure-password';"

# Create application user
docker-compose exec db psql -U postgres -c "CREATE USER app_user WITH PASSWORD 'app-password';"
docker-compose exec db psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE moviegasm_prod TO app_user;"
```

## 📊 Scaling

### Horizontal Scaling
```yaml
# docker-compose.prod.yml
services:
  app:
    deploy:
      replicas: 3
    # ... rest of configuration
```

### Load Balancing
```yaml
# Add to docker-compose.prod.yml
  nginx:
    # ... existing configuration
    depends_on:
      - app
    # Nginx will automatically load balance between app replicas
```

### Database Scaling
```bash
# Use external database service
# Update DATABASE_URL in environment variables
# Remove db service from docker-compose.prod.yml
```

## 🔄 CI/CD Pipeline

### Automatic Deployments
- **Push to develop**: Deploy to staging
- **Push to main**: Deploy to production
- **Pull requests**: Run tests only

### Manual Deployments
```bash
# Deploy specific branch
git checkout feature-branch
./scripts/deploy.sh staging
```

### Rollback
```bash
# Rollback to previous version
git checkout previous-commit
./scripts/deploy.sh production
```

## 📈 Performance Optimization

### Docker Optimizations
```dockerfile
# Use multi-stage builds
# Minimize layers
# Use .dockerignore
# Optimize package installation
```

### Application Optimizations
```typescript
// next.config.ts
const nextConfig = {
  output: 'standalone',
  experimental: {
    serverComponentsExternalPackages: ['@prisma/client'],
  },
  // ... other optimizations
}
```

### Database Optimizations
```sql
-- Add indexes for frequently queried columns
CREATE INDEX idx_movies_title ON movies(title);
CREATE INDEX idx_movies_genre ON movies(genre);

-- Analyze query performance
EXPLAIN ANALYZE SELECT * FROM movies WHERE title ILIKE '%action%';
```

## 📚 Additional Resources

- [Docker Best Practices](https://docs.docker.com/develop/best-practices/)
- [Next.js Performance](https://nextjs.org/docs/advanced-features/measuring-performance)
- [Prisma Performance](https://www.prisma.io/docs/guides/performance-and-optimization)
- [Nginx Configuration](https://nginx.org/en/docs/)
