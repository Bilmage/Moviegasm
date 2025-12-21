'use client'

import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import { MovieList } from '@/components/MovieList'
import { SignOutButton } from '@/components/SignOutButton'
import { HeroSection } from '@/components/dashboard/HeroSection'
import { BrandHubs } from '@/components/dashboard/BrandHubs'

export default function DashboardPage() {
  const { data: session, status } = useSession()

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!session && process.env.NODE_ENV === 'production') {
    redirect('/')
  }

  return (
    <div className="min-h-screen bg-background">


      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 space-y-12 pb-24">
        <HeroSection />

        <BrandHubs />

        <div className="space-y-16">
          <section>
            <MovieList type="popular" title="Trending Now" />
          </section>

          <section>
            <MovieList type="top_rated" title="Critically Acclaimed" />
          </section>

          <section>
            <MovieList type="upcoming" title="Coming Soon" />
          </section>
        </div>
      </main>
    </div>
  )
}
