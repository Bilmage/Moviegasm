# Next.js Full-Stack Application Template

This document provides a comprehensive, project-agnostic template for building modern Next.js applications following industry best practices. Use this as a blueprint for creating production-ready web applications.

## Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Setup Instructions](#setup-instructions)
5. [Development Workflow](#development-workflow)
6. [Architecture Patterns](#architecture-patterns)
7. [Best Practices](#best-practices)
8. [Deployment](#deployment)

---

## Project Overview

### Application Type
Modern full-stack web application built with Next.js App Router, featuring:
- Server-side rendering (SSR) and static site generation (SSG)
- API integration with external services
- User authentication and authorization
- State management with Redux Toolkit
- Responsive UI with Tailwind CSS
- Type-safe development with TypeScript

### Key Features Template
- User authentication (OAuth providers)
- Data fetching and caching
- Search functionality
- Responsive design
- Image optimization
- SEO optimization
- Error handling
- Loading states

---

## Technology Stack

### Core Framework
- **Next.js 15+** - React framework with App Router
- **React 19+** - UI library
- **TypeScript 5+** - Type safety
- **Node.js** - Runtime environment

### Styling & UI Components
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Headless accessible components
- **Lucide React** - Icon library
- **Class Variance Authority (CVA)** - Component variants
- **tailwind-merge** - Conditional class merging
- **clsx** - Class name utility

### State Management & Data Fetching
- **Redux Toolkit (RTK)** - State management
- **RTK Query** - Data fetching and caching
- **React Redux** - React bindings
- **Redux Persist** - State persistence
- **Axios** - HTTP client

### Authentication
- **Better Auth** - Modern authentication library
  - Email/Password authentication
  - OAuth providers (Google, GitHub, etc.)
  - Session management
  - CSRF protection
  - Rate limiting

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

### Build & Deployment
- **Docker** - Containerization
- **Vercel** - Deployment platform (recommended)
- **Nginx** - Reverse proxy (for self-hosting)

---

## Project Structure

```
project-root/
├── .kiro/                          # Kiro AI configuration
│   └── steering/                   # AI steering rules
│       ├── product.md
│       ├── tech.md
│       └── structure.md
├── public/                         # Static assets
│   ├── images/
│   └── favicon.ico
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── api/                    # API routes
│   │   │   └── auth/               # Authentication endpoints
│   │   ├── (auth)/                 # Auth route group
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (protected)/            # Protected routes group
│   │   │   └── dashboard/
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Home page
│   │   ├── globals.css             # Global styles
│   │   └── error.tsx               # Error boundary
│   ├── components/                 # React components
│   │   ├── ui/                     # Reusable UI components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   └── ...
│   │   ├── providers/              # Context providers
│   │   │   ├── AuthProvider.tsx
│   │   │   └── ReduxProvider.tsx
│   │   └── [feature]/              # Feature-specific components
│   ├── lib/                        # Utility functions
│   │   ├── utils.ts                # General utilities
│   │   ├── auth.ts                 # Auth utilities
│   │   └── api-client.ts           # API client config
│   ├── store/                      # Redux store
│   │   ├── api/                    # RTK Query APIs
│   │   │   ├── apiSlice.ts         # Base API slice
│   │   │   └── [feature]Api.ts     # Feature APIs
│   │   ├── slices/                 # Redux slices
│   │   ├── interfaces/             # TypeScript interfaces
│   │   │   ├── types.ts
│   │   │   └── constants.ts
│   │   └── store.ts                # Store configuration
│   ├── types/                      # Global TypeScript types
│   │   └── index.d.ts
│   └── middleware.ts               # Next.js middleware
├── .env.local                      # Environment variables (local)
├── .env.example                    # Environment variables template
├── .gitignore                      # Git ignore rules
├── components.json                 # shadcn/ui configuration
├── Dockerfile                      # Docker configuration
├── docker-compose.yml              # Docker Compose
├── eslint.config.mjs               # ESLint configuration
├── next.config.ts                  # Next.js configuration
├── package.json                    # Dependencies
├── postcss.config.js               # PostCSS configuration
├── tailwind.config.js              # Tailwind configuration
├── tsconfig.json                   # TypeScript configuration
└── README.md                       # Project documentation
```

### Directory Naming Conventions

- **kebab-case** for folders: `user-profile/`, `api-routes/`
- **PascalCase** for React components: `UserProfile.tsx`, `ApiClient.tsx`
- **camelCase** for utilities and non-component files: `formatDate.ts`, `apiHelper.ts`
- **Route groups** in parentheses: `(auth)/`, `(protected)/`

---

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm
- Git
- Code editor (VS Code recommended)

### Initial Setup

1. **Clone or create project**
```bash
npx create-next-app@latest project-name --typescript --tailwind --app --src-dir
cd project-name
```

2. **Install dependencies**
```bash
npm install
```

3. **Install additional packages**
```bash
# State Management
npm install @reduxjs/toolkit react-redux redux-persist

# Authentication
npm install better-auth

# UI Components
npm install @radix-ui/react-label @radix-ui/react-slot @radix-ui/react-tabs
npm install lucide-react class-variance-authority clsx tailwind-merge tailwindcss-animate

# HTTP Client
npm install axios

# Utilities
npm install query-string jwt-decode
```

4. **Setup environment variables**
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Database (if using)
DATABASE_URL=

# Authentication
BETTER_AUTH_SECRET=your-secret-key-here
BETTER_AUTH_URL=http://localhost:3000

# OAuth Providers
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

# External API (example)
NEXT_PUBLIC_API_BASE_URL=https://api.example.com
API_KEY=your-api-key
```

5. **Initialize shadcn/ui**
```bash
npx shadcn@latest init
```

6. **Add UI components**
```bash
npx shadcn@latest add button card input label tabs
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Development Workflow

### Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
npm run lint:fix         # Fix ESLint issues

# Type checking
npx tsc --noEmit         # Check TypeScript errors

# Testing (if configured)
npm test                 # Run tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage report
```

### Git Workflow

```bash
# Feature development
git checkout -b feature/feature-name
git add .
git commit -m "feat: add feature description"
git push origin feature/feature-name

# Commit message conventions (Conventional Commits)
# feat: new feature
# fix: bug fix
# docs: documentation changes
# style: formatting changes
# refactor: code refactoring
# test: adding tests
# chore: maintenance tasks
```

---

## Architecture Patterns

### 1. Component Architecture

#### UI Components (`src/components/ui/`)
Reusable, presentational components built with Radix UI and Tailwind CSS.

```typescript
// Example: Button component
import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
```

#### Feature Components
Domain-specific components that use UI components.

```typescript
// Example: DataCard component
'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'
import Link from 'next/link'

interface DataCardProps {
  id: number
  title: string
  imageUrl: string
  rating: number
  date: string
}

export function DataCard({ id, title, imageUrl, rating, date }: DataCardProps) {
  return (
    <Link href={`/items/${id}`}>
      <Card className="group cursor-pointer transition-all hover:shadow-lg">
        <div className="relative aspect-[2/3] overflow-hidden rounded-t-lg">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-transform group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <Badge className="absolute top-2 right-2">
            {rating.toFixed(1)}
          </Badge>
        </div>
        <CardContent className="p-4">
          <CardTitle className="line-clamp-2">{title}</CardTitle>
          <p className="text-sm text-muted-foreground">{date}</p>
        </CardContent>
      </Card>
    </Link>
  )
}
```

### 2. State Management with Redux Toolkit

#### Store Configuration (`src/store/store.ts`)

```typescript
import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import { apiSlice } from './api/apiSlice'
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage'

const persistConfig = {
  key: 'root',
  storage,
  whitelist: [], // Add slices to persist
}

const persistedReducer = persistReducer(persistConfig, apiSlice.reducer)

export const store = configureStore({
  reducer: {
    api: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(apiSlice.middleware),
})

setupListeners(store.dispatch)

export const persistor = persistStore(store)
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
```

#### API Slice (`src/store/api/apiSlice.ts`)

```typescript
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query'

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL,
  prepareHeaders: (headers) => {
    const token = localStorage.getItem('token')
    if (token) {
      headers.set('authorization', `Bearer ${token}`)
    }
    headers.set('Content-Type', 'application/json')
    return headers
  },
})

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions)
  
  if (result.error && result.error.status === 401) {
    // Handle token refresh or logout
  }
  
  return result
}

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Data', 'User', 'Auth'],
  endpoints: () => ({}),
})
```

#### Feature API (`src/store/api/dataApi.ts`)

```typescript
import { apiSlice } from './apiSlice'

export interface DataItem {
  id: number
  title: string
  description: string
  imageUrl: string
  rating: number
  createdAt: string
}

export interface DataListResponse {
  results: DataItem[]
  page: number
  totalPages: number
  totalResults: number
}

export const dataApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getDataList: builder.query<DataListResponse, { page?: number; filter?: string }>({
      query: ({ page = 1, filter }) => ({
        url: '/data',
        params: { page, filter },
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.results.map(({ id }) => ({ type: 'Data' as const, id })),
              { type: 'Data', id: 'LIST' },
            ]
          : [{ type: 'Data', id: 'LIST' }],
    }),
    
    getDataById: builder.query<DataItem, number>({
      query: (id) => `/data/${id}`,
      providesTags: (result, error, id) => [{ type: 'Data', id }],
    }),
    
    searchData: builder.query<DataListResponse, { query: string; page?: number }>({
      query: ({ query, page = 1 }) => ({
        url: '/search',
        params: { q: query, page },
      }),
      providesTags: [{ type: 'Data', id: 'SEARCH' }],
    }),
  }),
})

export const {
  useGetDataListQuery,
  useGetDataByIdQuery,
  useSearchDataQuery,
} = dataApi
```

### 3. Authentication with Better Auth

#### Auth Configuration (`src/lib/auth.ts`)

```typescript
import { betterAuth } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import { prisma } from "./prisma"

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
})
```

#### Auth Provider (`src/components/providers/AuthProvider.tsx`)

```typescript
'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

interface User {
  id: string
  email: string
  name: string
  image?: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/auth/session')
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const signIn = async (email: string, password: string) => {
    const response = await fetch('/api/auth/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    
    if (!response.ok) throw new Error('Sign in failed')
    
    await checkAuth()
    router.push('/dashboard')
  }

  const signOut = async () => {
    await fetch('/api/auth/signout', { method: 'POST' })
    setUser(null)
    router.push('/')
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
```

#### Middleware (`src/middleware.ts`)

```typescript
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-token')
  const { pathname } = request.nextUrl

  // Protected routes
  const protectedRoutes = ['/dashboard', '/profile', '/settings']
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Redirect authenticated users away from auth pages
  const authRoutes = ['/login', '/register']
  const isAuthRoute = authRoutes.some(route => pathname.startsWith(route))

  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
```

### 4. Layout Pattern

#### Root Layout (`src/app/layout.tsx`)

```typescript
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { AuthProvider } from '@/components/providers/AuthProvider'
import { ReduxProvider } from '@/components/providers/ReduxProvider'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Application Name',
  description: 'Application description',
  keywords: ['keyword1', 'keyword2'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Application Name',
    description: 'Application description',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ReduxProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </ReduxProvider>
      </body>
    </html>
  )
}
```

### 5. Error Handling

#### Error Boundary (`src/app/error.tsx`)

```typescript
'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
      <Button onClick={reset}>Try again</Button>
    </div>
  )
}
```

#### Not Found (`src/app/not-found.tsx`)

```typescript
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">404 - Page Not Found</h2>
      <p className="mb-4">Could not find requested resource</p>
      <Button asChild>
        <Link href="/">Return Home</Link>
      </Button>
    </div>
  )
}
```

---

## Best Practices

### 1. TypeScript

- Use strict mode in `tsconfig.json`
- Define interfaces for all data structures
- Avoid `any` type - use `unknown` when type is truly unknown
- Use type inference where possible
- Create shared types in `src/types/`

### 2. Component Design

- Keep components small and focused (Single Responsibility Principle)
- Use composition over inheritance
- Implement proper prop types with TypeScript
- Use `'use client'` directive only when necessary
- Prefer server components for better performance

### 3. State Management

- Use RTK Query for server state
- Use React Context for simple global state
- Keep Redux store minimal - only truly global state
- Implement proper cache invalidation tags
- Use optimistic updates for better UX

### 4. Performance

- Implement proper image optimization with Next.js Image
- Use dynamic imports for code splitting
- Implement proper loading states
- Use React.memo() for expensive components
- Implement pagination for large data sets
- Use proper caching strategies

### 5. Security

- Never expose sensitive keys in client-side code
- Implement CSRF protection
- Validate all user inputs
- Use environment variables for secrets
- Implement rate limiting
- Sanitize user-generated content

### 6. Accessibility

- Use semantic HTML elements
- Implement proper ARIA labels
- Ensure keyboard navigation works
- Test with screen readers
- Maintain proper color contrast ratios
- Use Radix UI for accessible components

### 7. SEO

- Implement proper metadata
- Use semantic HTML
- Implement Open Graph tags
- Create sitemap.xml
- Implement robots.txt
- Use proper heading hierarchy

### 8. Code Organization

- Group by feature, not by type
- Keep related files close together
- Use barrel exports (index.ts) sparingly
- Implement consistent naming conventions
- Write self-documenting code
- Add comments for complex logic only

### 9. Testing (Recommended Setup)

```bash
# Install testing libraries
npm install -D @testing-library/react @testing-library/jest-dom jest jest-environment-jsdom
npm install -D @testing-library/user-event
```

Example test:
```typescript
import { render, screen } from '@testing-library/react'
import { Button } from '@/components/ui/button'

describe('Button', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })
})
```

### 10. Git Practices

- Write meaningful commit messages
- Use conventional commits format
- Keep commits atomic and focused
- Review your own code before pushing
- Use feature branches
- Squash commits before merging

---

## Deployment

### Environment Variables

Create `.env.production`:
```env
NEXT_PUBLIC_APP_URL=https://yourdomain.com
DATABASE_URL=your-production-db-url
BETTER_AUTH_SECRET=your-production-secret
# Add all other production variables
```

### Vercel Deployment (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

```bash
# Or use Vercel CLI
npm install -g vercel
vercel
```

### Docker Deployment

#### Dockerfile
```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

#### docker-compose.yml
```yaml
version: '3.8'

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    env_file:
      - .env.production
    restart: unless-stopped
```

Build and run:
```bash
docker-compose up -d
```

### Self-Hosting with Nginx

#### nginx.conf
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Additional Resources

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org)
- [Better Auth Documentation](https://www.better-auth.com/docs)
- [Radix UI Documentation](https://www.radix-ui.com/docs)

### Tools
- [shadcn/ui](https://ui.shadcn.com) - UI component library
- [Vercel](https://vercel.com) - Deployment platform
- [Prisma](https://www.prisma.io) - Database ORM (optional)

---

## License

This template is provided as-is for use in your projects. Modify as needed for your specific requirements.

---

## Contributing

When using this template:
1. Remove project-specific references
2. Update environment variables
3. Customize styling and branding
4. Add your specific features
5. Update documentation

---

**Last Updated:** 2025-01-10
**Template Version:** 1.0.0
