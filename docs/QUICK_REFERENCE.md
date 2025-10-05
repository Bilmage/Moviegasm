# Quick Reference Guide

Common patterns, code snippets, and best practices for rapid development.

## Table of Contents

1. [Component Patterns](#component-patterns)
2. [API Patterns](#api-patterns)
3. [Form Handling](#form-handling)
4. [Authentication Patterns](#authentication-patterns)
5. [Data Fetching](#data-fetching)
6. [Common Utilities](#common-utilities)
7. [Styling Patterns](#styling-patterns)
8. [Error Handling](#error-handling)

---

## Component Patterns

### Server Component (Default)

```typescript
// src/app/page.tsx
import { DataList } from '@/components/DataList'

export default async function HomePage() {
  // Fetch data directly in server component
  const response = await fetch('https://api.example.com/data', {
    next: { revalidate: 3600 } // Cache for 1 hour
  })
  const data = await response.json()

  return (
    <main className="container mx-auto py-8">
      <h1 className="text-4xl font-bold mb-8">Welcome</h1>
      <DataList items={data} />
    </main>
  )
}
```

### Client Component

```typescript
// src/components/InteractiveComponent.tsx
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function InteractiveComponent() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>Count: {count}</p>
      <Button onClick={() => setCount(count + 1)}>
        Increment
      </Button>
    </div>
  )
}
```

### Compound Component Pattern

```typescript
// src/components/Card/index.tsx
import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  children: ReactNode
  className?: string
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn('rounded-lg border bg-card', className)}>
      {children}
    </div>
  )
}

function CardHeader({ children, className }: CardProps) {
  return (
    <div className={cn('p-6', className)}>
      {children}
    </div>
  )
}

function CardContent({ children, className }: CardProps) {
  return (
    <div className={cn('p-6 pt-0', className)}>
      {children}
    </div>
  )
}

Card.Header = CardHeader
Card.Content = CardContent

// Usage:
// <Card>
//   <Card.Header>Title</Card.Header>
//   <Card.Content>Content</Card.Content>
// </Card>
```

### Render Props Pattern

```typescript
interface DataFetcherProps<T> {
  url: string
  children: (data: T | null, loading: boolean, error: Error | null) => ReactNode
}

export function DataFetcher<T>({ url, children }: DataFetcherProps<T>) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [url])

  return <>{children(data, loading, error)}</>
}

// Usage:
// <DataFetcher url="/api/data">
//   {(data, loading, error) => {
//     if (loading) return <Spinner />
//     if (error) return <Error message={error.message} />
//     return <DataDisplay data={data} />
//   }}
// </DataFetcher>
```

---

## API Patterns

### RTK Query Endpoint

```typescript
// src/store/api/usersApi.ts
import { apiSlice } from './apiSlice'

export interface User {
  id: string
  name: string
  email: string
}

export const usersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // GET request
    getUsers: builder.query<User[], void>({
      query: () => '/users',
      providesTags: ['User'],
    }),
    
    // GET by ID
    getUserById: builder.query<User, string>({
      query: (id) => `/users/${id}`,
      providesTags: (result, error, id) => [{ type: 'User', id }],
    }),
    
    // POST request
    createUser: builder.mutation<User, Partial<User>>({
      query: (body) => ({
        url: '/users',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
    }),
    
    // PUT request
    updateUser: builder.mutation<User, { id: string; data: Partial<User> }>({
      query: ({ id, data }) => ({
        url: `/users/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'User', id }],
    }),
    
    // DELETE request
    deleteUser: builder.mutation<void, string>({
      query: (id) => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),
  }),
})

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi
```

### API Route Handler

```typescript
// src/app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    
    const users = await prisma.user.findMany({
      skip: (page - 1) * limit,
      take: limit,
    })
    
    return NextResponse.json({ users, page, limit })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const user = await prisma.user.create({
      data: body,
    })
    
    return NextResponse.json(user, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    )
  }
}
```

### Dynamic API Route

```typescript
// src/app/api/users/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: params.id },
    })
    
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(user)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch user' },
      { status: 500 }
    )
  }
}
```

---

## Form Handling

### React Hook Form with Zod

```typescript
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const formSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
})

type FormData = z.infer<typeof formSchema>

export function SignupForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      
      if (!response.ok) throw new Error('Signup failed')
      
      // Handle success
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          {...register('name')}
          placeholder="John Doe"
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          {...register('email')}
          placeholder="john@example.com"
        />
        {errors.email && (
          <p className="text-sm text-destructive">{errors.email.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          {...register('password')}
        />
        {errors.password && (
          <p className="text-sm text-destructive">{errors.password.message}</p>
        )}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Signing up...' : 'Sign Up'}
      </Button>
    </form>
  )
}
```

---

## Authentication Patterns

### Protected Route

```typescript
// src/app/(protected)/dashboard/page.tsx
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    redirect('/login')
  }

  return (
    <div>
      <h1>Welcome, {session.user.name}</h1>
    </div>
  )
}
```

### Login Component

```typescript
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      const response = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        throw new Error('Invalid credentials')
      }

      router.push('/dashboard')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 text-sm text-destructive bg-destructive/10 rounded">
          {error}
        </div>
      )}
      
      <Input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      
      <Input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      
      <Button type="submit" className="w-full">
        Sign In
      </Button>
    </form>
  )
}
```

### OAuth Button

```typescript
'use client'

import { Button } from '@/components/ui/button'

export function GoogleSignInButton() {
  const handleSignIn = async () => {
    window.location.href = '/api/auth/signin/google'
  }

  return (
    <Button onClick={handleSignIn} variant="outline" className="w-full">
      <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
        {/* Google icon SVG */}
      </svg>
      Continue with Google
    </Button>
  )
}
```

---

## Data Fetching

### Server Component Data Fetching

```typescript
// Fetch with caching
async function getData() {
  const res = await fetch('https://api.example.com/data', {
    next: { revalidate: 3600 } // Revalidate every hour
  })
  
  if (!res.ok) throw new Error('Failed to fetch data')
  
  return res.json()
}

export default async function Page() {
  const data = await getData()
  return <div>{/* Render data */}</div>
}
```

### Client Component with RTK Query

```typescript
'use client'

import { useGetDataQuery } from '@/store/api/dataApi'
import { Skeleton } from '@/components/ui/skeleton'

export function DataList() {
  const { data, isLoading, error } = useGetDataQuery()

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-20 w-full" />
        ))}
      </div>
    )
  }

  if (error) {
    return <div>Error loading data</div>
  }

  return (
    <div className="space-y-4">
      {data?.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  )
}
```

### Infinite Scroll

```typescript
'use client'

import { useEffect, useRef } from 'react'
import { useInfiniteQuery } from '@tanstack/react-query'

export function InfiniteList() {
  const observerTarget = useRef(null)

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['items'],
    queryFn: ({ pageParam = 1 }) =>
      fetch(`/api/items?page=${pageParam}`).then(res => res.json()),
    getNextPageParam: (lastPage) => lastPage.nextPage,
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasNextPage) {
          fetchNextPage()
        }
      },
      { threshold: 1 }
    )

    if (observerTarget.current) {
      observer.observe(observerTarget.current)
    }

    return () => observer.disconnect()
  }, [fetchNextPage, hasNextPage])

  return (
    <div>
      {data?.pages.map((page) =>
        page.items.map((item) => (
          <div key={item.id}>{item.name}</div>
        ))
      )}
      <div ref={observerTarget} />
      {isFetchingNextPage && <div>Loading more...</div>}
    </div>
  )
}
```

---

## Common Utilities

### Date Formatting

```typescript
// src/lib/date-utils.ts
import { format, formatDistance, formatRelative } from 'date-fns'

export function formatDate(date: string | Date, formatStr = 'PPP') {
  return format(new Date(date), formatStr)
}

export function formatRelativeDate(date: string | Date) {
  return formatRelative(new Date(date), new Date())
}

export function formatTimeAgo(date: string | Date) {
  return formatDistance(new Date(date), new Date(), { addSuffix: true })
}
```

### String Utilities

```typescript
// src/lib/string-utils.ts
export function truncate(str: string, length: number) {
  return str.length > length ? `${str.substring(0, length)}...` : str
}

export function slugify(str: string) {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
```

### Number Formatting

```typescript
// src/lib/number-utils.ts
export function formatCurrency(amount: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount)
}

export function formatNumber(num: number) {
  return new Intl.NumberFormat('en-US').format(num)
}

export function formatCompactNumber(num: number) {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    compactDisplay: 'short',
  }).format(num)
}
```

---

## Styling Patterns

### Conditional Classes

```typescript
import { cn } from '@/lib/utils'

function Button({ variant, size, className, ...props }) {
  return (
    <button
      className={cn(
        'rounded-md font-medium transition-colors',
        variant === 'primary' && 'bg-primary text-white',
        variant === 'secondary' && 'bg-secondary text-black',
        size === 'sm' && 'px-3 py-1 text-sm',
        size === 'lg' && 'px-6 py-3 text-lg',
        className
      )}
      {...props}
    />
  )
}
```

### Responsive Design

```typescript
<div className="
  grid
  grid-cols-1
  sm:grid-cols-2
  md:grid-cols-3
  lg:grid-cols-4
  gap-4
">
  {/* Content */}
</div>
```

### Dark Mode

```typescript
// Add to tailwind.config.js
module.exports = {
  darkMode: 'class',
  // ...
}

// Usage
<div className="bg-white dark:bg-gray-900 text-black dark:text-white">
  Content
</div>
```

---

## Error Handling

### Try-Catch with Toast

```typescript
'use client'

import { useToast } from '@/components/ui/use-toast'

export function DataForm() {
  const { toast } = useToast()

  const handleSubmit = async (data: FormData) => {
    try {
      const response = await fetch('/api/data', {
        method: 'POST',
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Failed to submit')
      }

      toast({
        title: 'Success',
        description: 'Data submitted successfully',
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Something went wrong',
        variant: 'destructive',
      })
    }
  }

  return <form onSubmit={handleSubmit}>{/* Form fields */}</form>
}
```

### Error Boundary

```typescript
'use client'

import { Component, ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <div>Something went wrong</div>
    }

    return this.props.children
  }
}
```

---

## Performance Tips

### Memoization

```typescript
import { memo, useMemo, useCallback } from 'react'

// Memoize component
export const ExpensiveComponent = memo(function ExpensiveComponent({ data }) {
  return <div>{/* Render data */}</div>
})

// Memoize value
function Component({ items }) {
  const sortedItems = useMemo(
    () => items.sort((a, b) => a.name.localeCompare(b.name)),
    [items]
  )
  
  return <div>{/* Use sortedItems */}</div>
}

// Memoize callback
function Component({ onSave }) {
  const handleSave = useCallback(() => {
    onSave()
  }, [onSave])
  
  return <button onClick={handleSave}>Save</button>
}
```

### Dynamic Imports

```typescript
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
  loading: () => <div>Loading...</div>,
  ssr: false, // Disable server-side rendering if needed
})

export function Page() {
  return (
    <div>
      <HeavyComponent />
    </div>
  )
}
```

---

**Last Updated:** 2025-01-10
