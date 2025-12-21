'use client'

import { MovieList } from '@/components/MovieList'

export default function MoviesPage() {
    return (
        <div className="min-h-screen bg-background">
            <main className="container mx-auto px-4 py-8 space-y-12 pb-24">
                <div className="space-y-2">
                    <h1 className="text-5xl font-bold text-glow-gold">Movies</h1>
                    <p className="text-lg text-muted-foreground">Discover your next favorite film</p>
                </div>

                <div className="space-y-16">
                    <section>
                        <MovieList type="popular" title="Popular Movies" />
                    </section>

                    <section>
                        <MovieList type="top_rated" title="Top Rated" />
                    </section>

                    <section>
                        <MovieList type="now_playing" title="Now Playing" />
                    </section>

                    <section>
                        <MovieList type="upcoming" title="Coming Soon" />
                    </section>
                </div>
            </main>
        </div>
    )
}
