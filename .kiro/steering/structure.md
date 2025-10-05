# Project Structure & Conventions

## Directory Organization

### Core Application (`src/app/`)
- **App Router structure** - Next.js 13+ file-based routing
- `layout.tsx` - Root layout with providers (Redux, Session)
- `page.tsx` - Route pages
- `globals.css` - Global styles and Tailwind imports

### Key Routes
- `/` - Home page
- `/movies` - Movies listing page
- `/movies/[id]` - Individual movie details
- `/dashboard` - User dashboard (authenticated)
- `/auth/error` - Authentication error handling
- `/api/auth/[...nextauth]` - NextAuth.js API routes

### Components (`src/components/`)
- **UI Components** (`ui/`) - Reusable Radix UI-based components
- **Feature Components** - Domain-specific components (MovieCard, SearchBar, etc.)
- **Providers** (`providers/`) - Context providers for Redux and Session

### State Management (`src/store/`)
- `store.ts` - Redux store configuration
- `api/` - RTK Query API definitions
  - `apiSlice.ts` - Base API slice
  - `tmdbApi.ts` - TMDB-specific endpoints
  - `axiosClient.ts` - Axios configuration
- `interfaces/` - TypeScript types and constants

### Utilities (`src/`)
- `lib/utils.ts` - General utility functions
- `app/utils/` - App-specific utilities
- `types/` - TypeScript type definitions

## Naming Conventions

### Files & Folders
- **kebab-case** for folders (`auth/error`, `movies/[id]`)
- **PascalCase** for React components (`MovieCard.tsx`)
- **camelCase** for utilities and non-component files (`authHelper.ts`)

### Components
- Use descriptive, domain-specific names (`MovieCard`, `SearchBar`)
- UI components follow Radix UI patterns (`button.tsx`, `card.tsx`)
- Provider components end with "Provider" (`SessionProvider`)

### API & State
- RTK Query hooks use `use[Entity][Action]Query` pattern
- API endpoints follow REST conventions
- Types mirror TMDB API structure with proper TypeScript interfaces

## Code Patterns

### Component Structure
- Use `'use client'` directive for client components
- Implement proper TypeScript interfaces for props
- Follow React best practices (hooks, proper key props, etc.)

### Styling
- Tailwind CSS classes for styling
- Use `cn()` utility for conditional classes
- Responsive design with mobile-first approach

### Image Handling
- Next.js Image component for optimization
- TMDB image URLs with proper sizing (`w500` for posters)
- Fallback placeholder images

### Authentication
- NextAuth.js session management
- Protected routes using session checks
- Google OAuth as primary provider