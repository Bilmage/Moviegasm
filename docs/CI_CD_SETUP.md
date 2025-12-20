# CI/CD Setup Documentation

This document outlines the CI/CD pipeline setup for Moviegasm using GitHub Actions and Docker Compose.

## 🏗️ Architecture Overview

The CI/CD pipeline consists of:
- **GitHub Actions** for automated testing, building, and deployment
- **Docker Compose** for local development and production orchestration
- **Multi-stage Docker builds** for optimized production images
- **Security scanning** with Trivy
- **Automated database migrations**

## 📁 File Structure

```
├── .github/workflows/
│   └── ci-cd.yml                 # GitHub Actions workflow
├── docker-compose.yml            # Development environment
├── docker-compose.prod.yml       # Production environment
├── Dockerfile                    # Development Docker image
├── Dockerfile.prod              # Production Docker image
├── nginx.prod.conf              # Production Nginx configuration
├── scripts/
│   ├── deploy.sh                # Deployment script
│   ├── backup.sh                # Database backup script
│   └── health-check.sh          # Health check script
└── env.example                  # Environment variables template
```

## 🚀 GitHub Actions Workflow

### Workflow Triggers
- **Push to main/develop branches**: Full CI/CD pipeline
- **Pull requests**: Testing and linting only

### Pipeline Stages

#### 1. Test & Lint
- Node.js 18 setup
- Dependency installation
- ESLint checking
- TypeScript type checking
- Test execution (if available)
- PostgreSQL service for database tests

#### 2. Build & Push
- Docker image building
- Multi-platform builds (AMD64, ARM64)
- Container registry push to GitHub Container Registry
- Image metadata extraction

#### 3. Security Scan
- Trivy vulnerability scanning
- SARIF report generation
- GitHub Security tab integration

#### 4. Deploy
- **Staging**: Automatic deployment on develop branch
- **Production**: Automatic deployment on main branch

## 🐳 Docker Configuration

### Development Environment
```yaml
# docker-compose.yml
services:
  app:        # Next.js application
  db:         # PostgreSQL database
  redis:      # Redis cache
  nginx:      # Reverse proxy
```

### Production Environment
```yaml
# docker-compose.prod.yml
services:
  app:        # Optimized Next.js app
  db:         # PostgreSQL with persistence
  redis:      # Redis with persistence
  nginx:      # Production Nginx with SSL
```

## 🔧 Environment Variables

### Required Variables
```bash
# Database
DATABASE_URL="postgresql://user:password@host:port/database"

# Authentication
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="https://yourdomain.com"

# External APIs
TMDB_API_KEY="your-tmdb-api-key"

# Redis
REDIS_URL="redis://localhost:6379"
```

### GitHub Secrets
Set these in your repository settings:
- `GITHUB_TOKEN` (automatically provided)
- `DOCKER_REGISTRY_TOKEN` (for container registry)

## 🚀 Deployment

### Local Development
```bash
# Start development environment
docker-compose up -d

# Run database migrations
docker-compose exec app npx prisma migrate dev

# Check logs
docker-compose logs -f app
```

### Production Deployment
```bash
# Deploy to production
./scripts/deploy.sh production

# Check health
./scripts/health-check.sh production

# Create backup
./scripts/backup.sh production
```

## 🔒 Security Features

### Container Security
- Non-root user execution
- Multi-stage builds for minimal attack surface
- Security scanning with Trivy
- Regular base image updates

### Network Security
- Nginx reverse proxy with SSL termination
- Rate limiting for API endpoints
- Security headers
- Request size limits

### Database Security
- Encrypted connections
- Regular backups
- Access controls

## 📊 Monitoring & Health Checks

### Health Check Endpoints
- Application: `GET /api/health`
- Database: PostgreSQL connection check
- Redis: Redis ping check

### Monitoring Scripts
```bash
# Check all services
./scripts/health-check.sh

# View logs
docker-compose logs -f

# Check resource usage
docker stats
```

## 🔄 Backup & Recovery

### Automated Backups
```bash
# Create backup
./scripts/backup.sh production

# Restore from backup
docker-compose exec db psql -U postgres -d moviegasm_prod < backup.sql
```

### Backup Retention
- Automatic cleanup of backups older than 7 days
- Compressed backups for storage efficiency

## 🛠️ Troubleshooting

### Common Issues

#### Build Failures
```bash
# Clear Docker cache
docker system prune -a

# Rebuild without cache
docker-compose build --no-cache
```

#### Database Connection Issues
```bash
# Check database status
docker-compose exec db pg_isready -U postgres

# View database logs
docker-compose logs db
```

#### Application Issues
```bash
# Check application logs
docker-compose logs app

# Restart services
docker-compose restart app
```

## 📈 Performance Optimization

### Docker Optimizations
- Multi-stage builds
- Layer caching
- Minimal base images
- Non-root user execution

### Application Optimizations
- Next.js standalone output
- Static file caching
- Gzip compression
- CDN integration ready

## 🔄 CI/CD Best Practices

### Branch Strategy
- `main`: Production releases
- `develop`: Staging environment
- Feature branches: Development

### Deployment Strategy
- Blue-green deployments
- Zero-downtime updates
- Rollback capabilities
- Health checks before traffic routing

### Security Practices
- Dependency scanning
- Container vulnerability scanning
- Secret management
- Access controls

## 📚 Additional Resources

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [Prisma Deployment Guide](https://www.prisma.io/docs/guides/deployment)
