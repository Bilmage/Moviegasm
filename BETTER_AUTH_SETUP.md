# Better Auth Setup Guide

This project has been configured with Better Auth for authentication. Follow these steps to complete the setup:

## 1. Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/moviegasm"

# Better Auth
BETTER_AUTH_SECRET="your-secret-key-here"
BETTER_AUTH_URL="http://localhost:3000"

# OAuth Providers (Optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"

# TMDB API
NEXT_PUBLIC_API_BASE_URL="https://api.themoviedb.org/3/"
NEXT_PUBLIC_API_KEY="your-tmdb-api-key"
```

## 2. Database Setup

1. **Install PostgreSQL** (if not already installed)
2. **Create a database** named `moviegasm`
3. **Run Prisma migrations**:
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```

## 3. OAuth Setup (Optional)

### Google OAuth
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://yourdomain.com/api/auth/callback/google`

### GitHub OAuth
1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Create a new OAuth App
3. Set Authorization callback URL:
   - `http://localhost:3000/api/auth/callback/github`
   - `https://yourdomain.com/api/auth/callback/github`

## 4. TMDB API Setup

1. Go to [TMDB API](https://www.themoviedb.org/settings/api)
2. Create an account and request an API key
3. Add your API key to the environment variables

## 5. Start the Application

```bash
npm run dev
```

## 6. Test Authentication

1. Visit `http://localhost:3000`
2. Try signing up with email/password
3. Test OAuth providers (if configured)
4. Verify protected routes work correctly

## Features Included

- ✅ Email/Password authentication
- ✅ Google OAuth (optional)
- ✅ GitHub OAuth (optional)
- ✅ Session management
- ✅ Protected routes
- ✅ Sign in/Sign up forms
- ✅ Sign out functionality
- ✅ Middleware protection

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check DATABASE_URL format
- Verify database exists

### OAuth Issues
- Check client IDs and secrets
- Verify redirect URIs match exactly
- Ensure OAuth apps are properly configured

### Session Issues
- Check BETTER_AUTH_SECRET is set
- Verify BETTER_AUTH_URL matches your domain
- Clear browser cookies if needed

## Next Steps

1. Customize the auth forms in `src/components/auth/`
2. Add additional OAuth providers if needed
3. Implement email verification
4. Add password reset functionality
5. Customize user profile management
