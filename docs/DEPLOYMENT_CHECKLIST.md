# Production Deployment Checklist

Use this checklist before deploying your application to production.

## 📋 Pre-Deployment Checklist

### ✅ Code Quality

- [ ] All TypeScript errors resolved (`npx tsc --noEmit`)
- [ ] ESLint passes with no errors (`npm run lint`)
- [ ] All tests passing (`npm test`)
- [ ] Code reviewed and approved
- [ ] No console.log statements in production code
- [ ] No commented-out code blocks
- [ ] All TODO comments addressed or documented

### ✅ Environment Configuration

- [ ] `.env.production` file created with production values
- [ ] All required environment variables set
- [ ] No development URLs in environment variables
- [ ] API keys rotated for production
- [ ] Database connection string updated
- [ ] OAuth redirect URLs configured for production domain
- [ ] CORS origins configured correctly
- [ ] Rate limiting configured

### ✅ Security

- [ ] All secrets stored in environment variables
- [ ] No API keys or secrets in code
- [ ] HTTPS enabled and enforced
- [ ] Security headers configured
- [ ] CSRF protection enabled
- [ ] XSS protection implemented
- [ ] SQL injection prevention verified
- [ ] Input validation on all forms
- [ ] File upload restrictions in place
- [ ] Rate limiting configured
- [ ] Authentication flows tested
- [ ] Password requirements enforced
- [ ] Session timeout configured
- [ ] Secure cookies enabled
- [ ] Content Security Policy configured

### ✅ Performance

- [ ] Images optimized and using Next.js Image component
- [ ] Code splitting implemented
- [ ] Lazy loading configured where appropriate
- [ ] Bundle size analyzed and optimized
- [ ] Unused dependencies removed
- [ ] Database queries optimized
- [ ] Caching strategy implemented
- [ ] CDN configured for static assets
- [ ] Compression enabled (gzip/brotli)
- [ ] Lighthouse score > 90

### ✅ Database

- [ ] Production database created
- [ ] Database migrations run
- [ ] Database backups configured
- [ ] Connection pooling configured
- [ ] Indexes created for frequently queried fields
- [ ] Database credentials secured
- [ ] Seed data added (if needed)
- [ ] Database monitoring enabled

### ✅ SEO & Analytics

- [ ] Meta tags configured
- [ ] Open Graph tags added
- [ ] Twitter Card tags added
- [ ] Sitemap.xml generated
- [ ] Robots.txt configured
- [ ] Google Analytics integrated
- [ ] Error tracking configured (Sentry, etc.)
- [ ] Structured data implemented
- [ ] Canonical URLs set
- [ ] 404 page customized

### ✅ Accessibility

- [ ] WCAG 2.1 AA compliance verified
- [ ] Keyboard navigation tested
- [ ] Screen reader tested
- [ ] Color contrast ratios verified
- [ ] Alt text on all images
- [ ] ARIA labels where needed
- [ ] Focus indicators visible
- [ ] Form labels properly associated

### ✅ Testing

- [ ] Unit tests passing
- [ ] Integration tests passing
- [ ] E2E tests passing (if implemented)
- [ ] Cross-browser testing completed
- [ ] Mobile responsiveness tested
- [ ] Authentication flows tested
- [ ] Payment flows tested (if applicable)
- [ ] Error scenarios tested
- [ ] Load testing completed

### ✅ Monitoring & Logging

- [ ] Error tracking configured
- [ ] Application monitoring set up
- [ ] Log aggregation configured
- [ ] Uptime monitoring enabled
- [ ] Performance monitoring enabled
- [ ] Database monitoring configured
- [ ] Alert thresholds set
- [ ] On-call rotation defined

### ✅ Documentation

- [ ] README.md updated
- [ ] API documentation complete
- [ ] Environment variables documented
- [ ] Deployment process documented
- [ ] Troubleshooting guide created
- [ ] Architecture diagrams updated
- [ ] Changelog updated

### ✅ Legal & Compliance

- [ ] Privacy policy added
- [ ] Terms of service added
- [ ] Cookie consent implemented (if EU users)
- [ ] GDPR compliance verified (if applicable)
- [ ] Data retention policy defined
- [ ] User data export functionality (if required)
- [ ] User data deletion functionality (if required)

### ✅ Backup & Recovery

- [ ] Backup strategy defined
- [ ] Automated backups configured
- [ ] Backup restoration tested
- [ ] Disaster recovery plan documented
- [ ] Data retention policy implemented

---

## 🚀 Deployment Steps

### 1. Pre-Deployment

```bash
# Pull latest changes
git checkout main
git pull origin main

# Install dependencies
npm ci

# Run tests
npm test

# Build application
npm run build

# Test production build locally
npm run start
```

### 2. Database Migration

```bash
# Backup production database
pg_dump -U username -d dbname > backup_$(date +%Y%m%d_%H%M%S).sql

# Run migrations
npx prisma migrate deploy

# Verify migration
npx prisma migrate status
```

### 3. Deploy Application

#### Vercel Deployment

```bash
# Deploy to production
vercel --prod

# Or push to main branch (if auto-deploy enabled)
git push origin main
```

#### Docker Deployment

```bash
# Build production image
docker build -t your-app:$(git rev-parse --short HEAD) .

# Tag as latest
docker tag your-app:$(git rev-parse --short HEAD) your-app:latest

# Push to registry
docker push your-app:latest

# Deploy to server
ssh user@server 'cd /app && docker-compose pull && docker-compose up -d'
```

### 4. Post-Deployment Verification

- [ ] Application loads successfully
- [ ] Authentication works
- [ ] Database connections working
- [ ] API endpoints responding
- [ ] Static assets loading
- [ ] Email sending working
- [ ] Payment processing working (if applicable)
- [ ] Third-party integrations working
- [ ] Mobile app working (if applicable)

### 5. Monitoring

- [ ] Check error tracking dashboard
- [ ] Verify monitoring alerts
- [ ] Check application logs
- [ ] Monitor performance metrics
- [ ] Verify uptime monitoring

---

## 🔄 Rollback Plan

If issues occur after deployment:

### Quick Rollback (Vercel)

```bash
# List deployments
vercel ls

# Rollback to previous deployment
vercel rollback [deployment-url]
```

### Docker Rollback

```bash
# Revert to previous image
docker-compose down
docker pull your-app:previous-tag
docker-compose up -d
```

### Database Rollback

```bash
# Restore from backup
psql -U username -d dbname < backup_YYYYMMDD_HHMMSS.sql

# Or rollback migration
npx prisma migrate resolve --rolled-back [migration-name]
```

---

## 📊 Post-Deployment Monitoring

### First 24 Hours

- [ ] Monitor error rates
- [ ] Check response times
- [ ] Verify user signups/logins
- [ ] Monitor database performance
- [ ] Check API rate limits
- [ ] Review user feedback
- [ ] Monitor server resources

### First Week

- [ ] Analyze user behavior
- [ ] Review performance metrics
- [ ] Check for memory leaks
- [ ] Monitor database growth
- [ ] Review error patterns
- [ ] Gather user feedback
- [ ] Plan hotfixes if needed

---

## 🔧 Common Issues & Solutions

### Issue: High Memory Usage

**Solution:**
- Check for memory leaks
- Optimize database queries
- Implement pagination
- Add caching layer

### Issue: Slow Response Times

**Solution:**
- Enable caching
- Optimize database indexes
- Implement CDN
- Use connection pooling

### Issue: Authentication Failures

**Solution:**
- Verify OAuth credentials
- Check redirect URLs
- Verify session configuration
- Check CORS settings

### Issue: Database Connection Errors

**Solution:**
- Verify connection string
- Check connection pool settings
- Verify database is running
- Check firewall rules

---

## 📞 Emergency Contacts

| Role | Name | Contact |
|------|------|---------|
| Lead Developer | [Name] | [Email/Phone] |
| DevOps Engineer | [Name] | [Email/Phone] |
| Database Admin | [Name] | [Email/Phone] |
| Product Manager | [Name] | [Email/Phone] |

---

## 📝 Deployment Log Template

```markdown
## Deployment - [Date]

**Version:** [Version Number]
**Deployed By:** [Name]
**Deployment Time:** [Time]

### Changes
- Feature 1
- Feature 2
- Bug fix 1

### Database Changes
- Migration 1
- Migration 2

### Configuration Changes
- Environment variable updates
- Feature flag changes

### Verification
- [x] Application loads
- [x] Authentication works
- [x] Database connected
- [x] APIs responding

### Issues
- None / [List any issues]

### Rollback Plan
- [Describe rollback steps if needed]
```

---

## ✅ Final Sign-Off

Before marking deployment as complete:

- [ ] All checklist items completed
- [ ] Deployment log filled out
- [ ] Team notified of deployment
- [ ] Monitoring dashboards reviewed
- [ ] No critical errors in logs
- [ ] Performance metrics acceptable
- [ ] Stakeholders informed

**Deployed By:** _______________  
**Date:** _______________  
**Time:** _______________  
**Sign-off:** _______________

---

**Remember:** Always have a rollback plan ready before deploying to production!
