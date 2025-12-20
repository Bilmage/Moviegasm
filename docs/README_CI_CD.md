# Moviegasm CI/CD Setup

This repository now includes a complete CI/CD pipeline using GitHub Actions and Docker Compose, set up using Context7 MCP tools for best practices and modern deployment strategies.

## 🎯 What's Included

### GitHub Actions Workflow (`.github/workflows/ci-cd.yml`)
- **Automated Testing**: Linting, type checking, and test execution
- **Multi-stage Docker Builds**: Optimized for production
- **Security Scanning**: Trivy vulnerability scanning
- **Container Registry**: Automatic push to GitHub Container Registry
- **Environment-based Deployment**: Staging and production environments

### Docker Configuration
- **Development Environment** (`docker-compose.yml`): Full development stack
- **Production Environment** (`docker-compose.prod.yml`): Optimized production setup
- **Multi-stage Dockerfiles**: Separate development and production builds
- **Nginx Configuration**: Production-ready reverse proxy with SSL support

### Deployment Scripts
- **`scripts/deploy.sh`**: Automated deployment script
- **`scripts/backup.sh`**: Database backup automation
- **`scripts/health-check.sh`**: Service health monitoring

### Documentation
- **`docs/CI_CD_SETUP.md`**: Complete CI/CD architecture documentation
- **`docs/DEPLOYMENT_GUIDE.md`**: Step-by-step deployment instructions

## 🚀 Quick Start

### 1. Environment Setup
```bash
# Copy environment template
cp env.example .env

# Configure your environment variables
nano .env
```

### 2. Local Development
```bash
# Start development environment
docker-compose up -d

# Run database migrations
docker-compose exec app npx prisma migrate dev

# Access application at http://localhost:3000
```

### 3. Production Deployment
```bash
# Deploy to production
./scripts/deploy.sh production

# Verify deployment
./scripts/health-check.sh production
```

## 🔧 Key Features

### CI/CD Pipeline
- **Automated testing** on every push and PR
- **Multi-platform Docker builds** (AMD64, ARM64)
- **Security scanning** with vulnerability reports
- **Environment-specific deployments**
- **Database migration automation**

### Docker Optimizations
- **Multi-stage builds** for minimal production images
- **Non-root user execution** for security
- **Layer caching** for faster builds
- **Standalone Next.js output** for optimal performance

### Production Features
- **Nginx reverse proxy** with SSL termination
- **Rate limiting** for API endpoints
- **Security headers** and best practices
- **Health checks** and monitoring
- **Automated backups** with retention policies

## 📊 Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   GitHub        │    │   Docker        │    │   Production    │
│   Actions       │───▶│   Registry      │───▶│   Environment   │
│   (CI/CD)       │    │   (Images)      │    │   (Deployment)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Testing       │    │   Security      │    │   Monitoring    │
│   & Linting     │    │   Scanning      │    │   & Health      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🔒 Security Features

- **Container vulnerability scanning** with Trivy
- **Non-root container execution**
- **SSL/TLS termination** with Nginx
- **Rate limiting** and request size limits
- **Security headers** and best practices
- **Secret management** with GitHub Secrets

## 📈 Performance Optimizations

- **Multi-stage Docker builds** for minimal images
- **Next.js standalone output** for optimal performance
- **Static file caching** with Nginx
- **Gzip compression** for reduced bandwidth
- **Database connection pooling**
- **Redis caching** for improved performance

## 🛠️ Available Commands

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues
```

### Docker
```bash
docker-compose up -d                    # Start development environment
docker-compose -f docker-compose.prod.yml up -d  # Start production environment
docker-compose logs -f app              # View application logs
docker-compose exec app npx prisma migrate dev  # Run database migrations
```

### Deployment Scripts
```bash
./scripts/deploy.sh staging     # Deploy to staging
./scripts/deploy.sh production  # Deploy to production
./scripts/health-check.sh       # Check service health
./scripts/backup.sh production   # Create database backup
```

## 📚 Documentation

- **[CI/CD Setup Guide](docs/CI_CD_SETUP.md)**: Complete architecture and configuration details
- **[Deployment Guide](docs/DEPLOYMENT_GUIDE.md)**: Step-by-step deployment instructions
- **[Environment Setup](docs/ENV_SETUP.md)**: Environment variable configuration

## 🔄 Workflow

### Development Workflow
1. **Create feature branch** from `develop`
2. **Make changes** and test locally
3. **Push to feature branch** → Triggers CI pipeline
4. **Create pull request** → Runs tests and security scans
5. **Merge to develop** → Deploys to staging environment
6. **Merge to main** → Deploys to production environment

### Production Workflow
1. **Automatic deployment** on push to `main`
2. **Health checks** before traffic routing
3. **Database migrations** run automatically
4. **Monitoring** and alerting configured
5. **Backup automation** with retention policies

## 🎉 Benefits

- **Automated deployments** reduce manual errors
- **Consistent environments** across development, staging, and production
- **Security scanning** catches vulnerabilities early
- **Performance optimizations** ensure fast deployments
- **Monitoring and health checks** provide operational visibility
- **Backup automation** ensures data safety
- **Scalable architecture** supports growth

## 🚨 Troubleshooting

### Common Issues
- **Port conflicts**: Check if ports 3000, 5432, 6379 are available
- **Database connection**: Verify DATABASE_URL environment variable
- **Build failures**: Check Docker logs and clear cache
- **Permission issues**: Ensure scripts are executable (`chmod +x scripts/*.sh`)

### Getting Help
- Check the [Deployment Guide](docs/DEPLOYMENT_GUIDE.md) for detailed troubleshooting
- Review [CI/CD Setup](docs/CI_CD_SETUP.md) for architecture details
- Check GitHub Actions logs for CI/CD issues
- Use `docker-compose logs` for container debugging

---

**Built with Context7 MCP** - This CI/CD setup was created using Context7 MCP tools to ensure best practices and modern deployment strategies are followed.
