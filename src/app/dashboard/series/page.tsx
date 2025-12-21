'use client'

import { MovieList } from '@/components/MovieList'

export default function SeriesPage() {
    return (
        <div className="min-h-screen bg-background">
            <main className="container mx-auto px-4 py-8 space-y-12 pb-24">
                <div className="space-y-2">
                    <h1 className="text-5xl font-bold text-glow-gold">TV Series</h1>
                    <p className="text-lg text-muted-foreground">Binge-worthy shows just for you</p>
                </div>

                <div className="space-y-16">
                    <section>
                        <MovieList category="tv" type="popular" title="Popular Series" />
                    </section>

                    <section>
                        <MovieList category="tv" type="top_rated" title="Top Rated Series" />
                    </section>

                    <section>
                        <MovieList category="tv" type="on_the_air" title="On The Air" />
                    </section>

                    <section>
                        <MovieList category="tv" type="airing_today" title="Airing Today" />
                    </section>
                </div>
            </main>
        </div>
    )
}
